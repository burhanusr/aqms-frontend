import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { airQualityIndexService } from '@/services/aq-index.service';
import { CreateParameterDTO, Parameter } from '@/types/parameter.types';
import { parameterService } from '@/services/parameter.service';

export function useParameterForm() {
  const queryClient = useQueryClient();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Parameter | null>(null);
  const [selectedIndexId, setSelectedIndexId] = useState<string>('');

  const [form, setForm] = useState<CreateParameterDTO>({
    code: '',
    name: '',
    unit: '',
    type: 'POLLUTANT',
    isIndexable: true,
    averagingTime: null,
    breakpoints: [],
  });

  const { data: aqiData } = useQuery({
    queryKey: ['air-quality-indices'],
    queryFn: async () => await airQualityIndexService.getAll(),
  });

  const { data: aqiDetailData } = useQuery({
    queryKey: ['air-quality-index', selectedIndexId],
    queryFn: async () => await airQualityIndexService.getById(selectedIndexId),
    enabled: !!selectedIndexId,
  });

  const createMutation = useMutation({
    mutationFn: (data: CreateParameterDTO) => parameterService.create(data),
    onSuccess: (_) => {
      queryClient.invalidateQueries({ queryKey: ['pollutant-parameters'] });
      queryClient.invalidateQueries({ queryKey: ['environment-parameters'] });

      toast.success('Parameter Created', {
        description: `${form.name} (${form.code}) has been successfully created.`,
        duration: 4000,
      });

      setDialogOpen(false);
      resetForm();
    },
    onError: (error: any) => {
      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        'Failed to create parameter';
      const errorDetails = error?.response?.data?.errors;

      toast.error('Creation Failed', {
        description: errorMessage,
        duration: 5000,
      });

      if (errorDetails && Array.isArray(errorDetails)) {
        errorDetails.forEach((err: any) => {
          toast.error(`Validation Error`, {
            description: `${err.field}: ${err.message}`,
            duration: 4000,
          });
        });
      }
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: CreateParameterDTO }) =>
      parameterService.update(id, data),
    onSuccess: (_) => {
      queryClient.invalidateQueries({ queryKey: ['pollutant-parameters'] });
      queryClient.invalidateQueries({ queryKey: ['environment-parameters'] });

      toast.success('Parameter Updated', {
        description: `${form.name} (${form.code}) has been successfully updated.`,
        duration: 4000,
      });

      setDialogOpen(false);
      resetForm();
    },
    onError: (error: any) => {
      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        'Failed to update parameter';
      const errorDetails = error?.response?.data?.errors;

      toast.error('Update Failed', {
        description: errorMessage,
        duration: 5000,
      });

      if (errorDetails && Array.isArray(errorDetails)) {
        errorDetails.forEach((err: any) => {
          toast.error(`Validation Error`, {
            description: `${err.field}: ${err.message}`,
            duration: 4000,
          });
        });
      }
    },
  });

  const resetForm = () => {
    setForm({
      code: '',
      name: '',
      unit: '',
      type: 'POLLUTANT',
      isIndexable: true,
      averagingTime: null,
      breakpoints: [],
    });
    setSelectedIndexId('');
    setEditing(null);
  };

  const openCreate = () => {
    resetForm();
    setDialogOpen(true);
  };

  const openEdit = async (parameter: Parameter) => {
    setEditing(parameter);

    try {
      const response = await parameterService.getById(parameter.id);
      const fullParameter = response.data;

      // Set the selected index ID first
      let indexId = '';
      if (fullParameter.breakpoints?.[0]?.indexStandard?.id) {
        indexId = fullParameter.breakpoints[0].indexStandard.id.toString();
        setSelectedIndexId(indexId);
      }

      // If there are breakpoints, fetch the AQI details to map them correctly
      let mappedBreakpoints: Array<{
        indexRangeId: number;
        cLow: number | string;
        cHigh: number | string;
      }> = [];

      if (
        fullParameter.isIndexable &&
        fullParameter.breakpoints?.length > 0 &&
        indexId
      ) {
        try {
          const aqiDetails = await airQualityIndexService.getById(indexId);

          // Map each breakpoint to its corresponding range in the AQI standard
          mappedBreakpoints = fullParameter.breakpoints.map((bp: any) => {
            // Find the matching range by comparing iLow, iHigh, and category
            const matchingRange = aqiDetails.data.ranges.find(
              (range: any) =>
                range.category === bp.category &&
                range.iLow === bp.iLow &&
                range.iHigh === bp.iHigh,
            );

            if (!matchingRange) {
              console.warn(`No matching range found for breakpoint:`, bp);
            }

            return {
              indexRangeId: matchingRange?.id || bp.id,
              cLow: bp.cLow,
              cHigh: bp.cHigh,
            };
          });

          console.log('Mapped breakpoints:', mappedBreakpoints);
        } catch (error) {
          console.error('Failed to fetch AQI details:', error);
          // Fallback: try to use breakpoint IDs directly
          mappedBreakpoints = fullParameter.breakpoints.map((bp: any) => ({
            indexRangeId: bp.id,
            cLow: bp.cLow,
            cHigh: bp.cHigh,
          }));
        }
      }

      setForm({
        code: fullParameter.code,
        name: fullParameter.name,
        unit: fullParameter.unit,
        type: fullParameter.type,
        isIndexable: fullParameter.isIndexable,
        averagingTime: fullParameter.averagingTime || null,
        breakpoints: mappedBreakpoints,
      });

      setDialogOpen(true);
    } catch (error: any) {
      toast.error('Failed to Load Parameter', {
        description: 'Could not fetch parameter details for editing.',
        duration: 4000,
      });
      console.error('Failed to fetch parameter details:', error);
    }
  };

  const validateForm = (): { valid: boolean; errors: string[] } => {
    const errors: string[] = [];

    if (!form.code.trim()) {
      errors.push('Code is required');
    }

    if (!form.name.trim()) {
      errors.push('Name is required');
    }

    if (!form.unit.trim()) {
      errors.push('Unit is required');
    }

    if (form.type === 'POLLUTANT') {
      if (!form.averagingTime) {
        errors.push('Averaging time is required for pollutant parameters');
      }

      if (!selectedIndexId) {
        errors.push('AQI standard must be selected');
      }

      if (form.breakpoints.length === 0) {
        errors.push('At least one breakpoint must be configured');
      }

      // Get the ranges from the query data
      const rangeNames = aqiDetailData?.data?.ranges || [];

      form.breakpoints.forEach((bp) => {
        const rangeName =
          rangeNames.find((r: any) => r.id === bp.indexRangeId)?.category ||
          'Unknown';

        const cLow = bp.cLow === '' ? 0 : Number(bp.cLow);
        const cHigh = bp.cHigh === '' ? 0 : Number(bp.cHigh);

        if (
          (bp.cLow === '' || cLow === 0) &&
          (bp.cHigh === '' || cHigh === 0)
        ) {
          errors.push(
            `${rangeName}: Both concentration values cannot be empty`,
          );
        }

        if (bp.cLow !== '' && cLow < 0) {
          errors.push(`${rangeName}: Low concentration cannot be negative`);
        }

        if (bp.cHigh !== '' && cHigh < 0) {
          errors.push(`${rangeName}: High concentration cannot be negative`);
        }

        if (bp.cLow !== '' && bp.cHigh !== '' && cHigh < cLow) {
          errors.push(
            `${rangeName}: High concentration (${cHigh}) cannot be less than low concentration (${cLow})`,
          );
        }
      });

      // Check if all ranges have breakpoints using the query data
      const totalRanges = aqiDetailData?.data?.ranges?.length || 0;
      if (totalRanges > 0) {
        const filledBreakpoints = form.breakpoints.filter(
          (bp) =>
            bp.cLow !== '' &&
            bp.cHigh !== '' &&
            Number(bp.cLow) >= 0 &&
            Number(bp.cHigh) > 0,
        );

        if (filledBreakpoints.length < totalRanges) {
          errors.push(`Please fill in all ${totalRanges} breakpoint ranges`);
        }
      }
    }

    return { valid: errors.length === 0, errors };
  };

  const handleSubmit = () => {
    const validation = validateForm();

    if (!validation.valid) {
      toast.error('Validation Failed', {
        description: 'Please fix the following errors:',
        duration: 5000,
      });

      validation.errors.forEach((error) => {
        toast.error('Field Error', {
          description: error,
          duration: 4000,
        });
      });

      return;
    }

    const submitData: CreateParameterDTO = {
      ...form,
      averagingTime: form.type === 'ENVIRONMENT' ? null : form.averagingTime,
      breakpoints:
        form.type === 'ENVIRONMENT'
          ? []
          : form.breakpoints.map((bp) => ({
              indexRangeId: bp.indexRangeId,
              cLow: bp.cLow === '' ? 0 : Number(bp.cLow),
              cHigh: bp.cHigh === '' ? 0 : Number(bp.cHigh),
            })),
    };

    if (editing) {
      updateMutation.mutate({ id: editing.id, data: submitData });
    } else {
      createMutation.mutate(submitData);
    }
  };

  return {
    openCreate,
    openEdit,
    dialogProps: {
      open: dialogOpen,
      editing,
      form,
      setForm,
      selectedIndexId,
      setSelectedIndexId,
      aqiList: aqiData?.data || [],
      selectedAqiRanges: aqiDetailData?.data?.ranges || [],
      isSubmitting: createMutation.isPending || updateMutation.isPending,
      onClose: () => setDialogOpen(false),
      onSubmit: handleSubmit,
    },
  };
}

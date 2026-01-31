// useDeviceForm.ts
import { useState, useEffect } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { deviceService } from '@/services/device.service';
import {
  CreateDeviceRequest,
  Device,
  UpdateDeviceRequest,
} from '@/types/device.types';
import { airQualityIndexService } from '@/services/aq-index.service';
import { parameterService } from '@/services/parameter.service';

export function useDeviceForm() {
  const queryClient = useQueryClient();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Device | null>(null);

  const [form, setForm] = useState<CreateDeviceRequest>({
    code: '',
    name: '',
    location: '',
    isActive: true,
    indexId: '',
    parameterIds: [],
  });

  // Fetch Air Quality Index Standards
  const { data: indexStandardsData } = useQuery({
    queryKey: ['air-quality-indexes'],
    queryFn: async () => await airQualityIndexService.getAll(),
    enabled: dialogOpen,
  });

  // Find selected index standard code
  const selectedIndexStandard = indexStandardsData?.data?.find(
    (standard) => standard.id.toString() === form.indexId,
  );

  // Fetch Parameters filtered by selected index
  const { data: parametersData } = useQuery({
    queryKey: ['parameters', selectedIndexStandard?.code],
    queryFn: async () =>
      await parameterService.getAll({
        index: selectedIndexStandard?.code,
      }),
    enabled: dialogOpen && !!selectedIndexStandard?.code,
  });

  // Fetch device details when editing (to get sensors/parameters)
  const { data: deviceDetailData } = useQuery({
    queryKey: ['device', editing?.id],
    queryFn: async () => await deviceService.getById(editing!.id),
    enabled: !!editing,
  });

  const createMutation = useMutation({
    mutationFn: (data: CreateDeviceRequest) => deviceService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['devices'] });
      setDialogOpen(false);
      resetForm();
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateDeviceRequest }) =>
      deviceService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['devices'] });
      queryClient.invalidateQueries({ queryKey: ['device', editing?.id] });
      setDialogOpen(false);
      resetForm();
    },
  });

  const resetForm = () => {
    setForm({
      code: '',
      name: '',
      location: '',
      isActive: true,
      indexId: '',
      parameterIds: [],
    });
    setEditing(null);
  };

  const openCreate = () => {
    resetForm();
    setDialogOpen(true);
  };

  const openEdit = (device: Device) => {
    setEditing(device);
    setDialogOpen(true);
  };

  // Update form when device detail is loaded
  useEffect(() => {
    if (editing && deviceDetailData?.data) {
      const detail = deviceDetailData.data;
      setForm({
        code: detail.code,
        name: detail.name,
        location: detail.location,
        isActive: detail.isActive,
        indexId: detail.indexStandard.id.toString(),
        parameterIds: detail.sensors.map((sensor) => sensor.id),
      });
    }
  }, [editing, deviceDetailData]);

  // Reset parameter selection when index changes
  const handleIndexChange = (indexId: string) => {
    setForm({
      ...form,
      indexId,
      parameterIds: [], // Clear selected parameters when index changes
    });
  };

  const handleSubmit = () => {
    if (
      !form.code ||
      !form.name ||
      !form.location ||
      !form.indexId ||
      !form.parameterIds.length
    ) {
      return;
    }

    if (editing) {
      // For update, we don't send the code (it's not editable)
      const updateData: UpdateDeviceRequest = {
        name: form.name,
        location: form.location,
        isActive: form.isActive,
        indexId: form.indexId,
        parameterIds: form.parameterIds,
      };
      updateMutation.mutate({ id: editing.id, data: updateData });
    } else {
      createMutation.mutate(form);
    }
  };

  const handleParameterToggle = (parameterId: number, checked: boolean) => {
    const currentParams = form.parameterIds || [];
    const updatedParams = checked
      ? [...currentParams, parameterId]
      : currentParams.filter((id) => id !== parameterId);

    setForm({ ...form, parameterIds: updatedParams });
  };

  const isParameterSelected = (parameterId: number) => {
    return (form.parameterIds || []).includes(parameterId);
  };

  return {
    openCreate,
    openEdit,
    dialogProps: {
      open: dialogOpen,
      editing,
      form,
      setForm,
      indexStandards: indexStandardsData?.data || [],
      parameters: parametersData?.data || [],
      handleParameterToggle,
      isParameterSelected,
      handleIndexChange, // Add this new handler
      isSubmitting: createMutation.isPending || updateMutation.isPending,
      onClose: () => {
        setDialogOpen(false);
        resetForm();
      },
      onSubmit: handleSubmit,
    },
  };
}

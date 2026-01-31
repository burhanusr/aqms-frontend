import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Parameter } from '@/types/parameter.types';
import { parameterService } from '@/services/parameter.service';

export function useParameterDelete() {
  const queryClient = useQueryClient();
  const [deleteTarget, setDeleteTarget] = useState<Parameter | null>(null);

  const deleteMutation = useMutation({
    mutationFn: (id: number) => parameterService.delete(id),
    onSuccess: (_, _id) => {
      queryClient.invalidateQueries({ queryKey: ['pollutant-parameters'] });
      queryClient.invalidateQueries({ queryKey: ['environment-parameters'] });

      toast.success('Parameter Deleted', {
        description: `${deleteTarget?.name} has been successfully removed.`,
        duration: 4000,
      });

      setDeleteTarget(null);
    },
    onError: (error: any) => {
      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        'Failed to delete parameter';

      toast.error('Deletion Failed', {
        description: errorMessage,
        duration: 5000,
      });
    },
  });

  const open = (parameter: Parameter) => {
    setDeleteTarget(parameter);
  };

  const close = () => {
    setDeleteTarget(null);
  };

  const confirm = () => {
    if (deleteTarget) {
      deleteMutation.mutate(deleteTarget.id);
    }
  };

  return {
    open,
    close,
    confirm,
    dialogProps: {
      target: deleteTarget,
      loading: deleteMutation.isPending,
      onClose: close,
      onConfirm: confirm,
    },
  };
}

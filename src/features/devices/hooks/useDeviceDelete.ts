import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deviceService } from '@/services/device.service';
import { Device } from '@/types/device.types';

export function useDeviceDelete() {
  const queryClient = useQueryClient();
  const [deleteTarget, setDeleteTarget] = useState<Device | null>(null);

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deviceService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['devices'] });
      setDeleteTarget(null);
    },
  });

  const open = (device: Device) => {
    setDeleteTarget(device);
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
      onClose: close,
      onConfirm: confirm,
    },
  };
}

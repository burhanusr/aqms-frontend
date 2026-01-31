import { deviceService } from '@/services/device.service';
import { Device, DeviceDetail } from '@/types/device.types';
import { useState } from 'react';

export function useDeviceDetail() {
  const [detailTarget, setDetailTarget] = useState<DeviceDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);

  const open = async (device: Device) => {
    setDetailLoading(true);
    setDetailTarget(null);

    try {
      const response = await deviceService.getById(device.id);
      setDetailTarget(response.data);
    } catch (error) {
      console.error('Failed to fetch device details:', error);
    } finally {
      setDetailLoading(false);
    }
  };

  const close = () => {
    setDetailTarget(null);
  };

  return {
    open,
    close,
    dialogProps: {
      target: detailTarget,
      loading: detailLoading,
      onClose: close,
    },
  };
}

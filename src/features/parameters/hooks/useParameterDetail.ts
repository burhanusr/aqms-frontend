import { parameterService } from '@/services/parameter.service';
import { Parameter, ParameterDetail } from '@/types/parameter.types';
import { useState } from 'react';

export function useParameterDetail() {
  const [detailTarget, setDetailTarget] = useState<ParameterDetail | null>(
    null,
  );
  const [detailLoading, setDetailLoading] = useState(false);

  const open = async (parameter: Parameter) => {
    setDetailLoading(true);
    setDetailTarget(null);

    try {
      const response = await parameterService.getById(parameter.id);
      setDetailTarget(response.data);
    } catch (error) {
      console.error('Failed to fetch parameter details:', error);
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

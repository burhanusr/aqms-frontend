import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { parameterService } from '@/services/parameter.service';

export function useParameters() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [activeTab, setActiveTab] = useState<'pollutant' | 'environment'>(
    'pollutant',
  );

  const { data: pollutantData, isLoading: pollutantLoading } = useQuery({
    queryKey: ['pollutant-parameters', page, limit, search],
    queryFn: () => parameterService.getAllPollutants({ page, limit, search }),
  });

  const { data: environmentData, isLoading: environmentLoading } = useQuery({
    queryKey: ['environment-parameters', page, limit, search],
    queryFn: () => parameterService.getAllEnvironments({ page, limit, search }),
  });

  const pollutantParameters = pollutantData?.data ?? [];
  const environmentParameters = environmentData?.data ?? [];

  const isLoading = pollutantLoading || environmentLoading;

  // Use active tab's data for pagination
  const totalPages =
    activeTab === 'pollutant'
      ? pollutantData?.pages || 0
      : environmentData?.pages || 0;

  const total =
    activeTab === 'pollutant'
      ? pollutantData?.total || 0
      : environmentData?.total || 0;

  return {
    pollutantParameters,
    environmentParameters,
    isLoading,
    totalPages,
    total,
    page,
    limit,
    search,
    activeTab,
    setSearch,
    setPage,
    setLimit,
    setActiveTab,
  };
}

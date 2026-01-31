import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { deviceService } from '@/services/device.service';

export function useDevices() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const { data, isLoading } = useQuery({
    queryKey: ['devices', page, limit, search],
    queryFn: async () => await deviceService.getAll({ page, limit, search }),
  });

  return {
    devices: data?.data || [],
    totalPages: data?.pages || 0,
    total: data?.total || 0,
    isLoading,
    page,
    limit,
    search,
    setSearch,
    setPage,
    setLimit,
  };
}

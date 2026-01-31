import { AppPageHeader } from '@/components/app-page-header';
import { Button } from '@/components/ui/button';
import { AppPagination } from '@/components/app-pagination';
import { LoadingState } from '@/components/loading-state';
import { createFileRoute } from '@tanstack/react-router';
import { PlusIcon } from 'lucide-react';
import { useDevices } from '@/features/devices/hooks/useDevices';
import { useDeviceForm } from '@/features/devices/hooks/useDeviceForm';
import { useDeviceDelete } from '@/features/devices/hooks/useDeviceDelete';
import { DeviceToolbar } from '@/features/devices/components/device-tollbar';
import { DeviceEmptyState } from '@/features/devices/components/device-empty-state';
import { DeviceTable } from '@/features/devices/components/device-table';
import { DeviceGrid } from '@/features/devices/components/device-grid';
import { DeviceFormDialog } from '@/features/devices/components/dialogs/device-form-dialog';
import { DeviceDeleteDialog } from '@/features/devices/components/dialogs/device-delete-dialog';
import { useDeviceDetail } from '@/features/devices/hooks/useDeviceDetail';
import { DeviceDetailDialog } from '@/features/devices/components/dialogs/device-detail-dialog';
import { useState } from 'react';

export const Route = createFileRoute('/devices/')({
  component: RouteComponent,
  staticData: {
    breadcrumb: [{ label: 'Dashboard', to: '/' }, { label: 'Devices' }],
  },
});

function RouteComponent() {
  const {
    devices,
    isLoading,
    total,
    totalPages,
    page,
    limit,
    search,
    setSearch,
    setPage,
    setLimit,
  } = useDevices();

  const form = useDeviceForm();
  const detail = useDeviceDetail();
  const deleteDialog = useDeviceDelete();

  const [view, setView] = useState<'table' | 'grid'>('table');
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

  const hasSearchQuery = search.trim().length > 0;

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    setSelectedIds(new Set());
  };

  const handlePageSizeChange = (newPageSize: number) => {
    setLimit(newPageSize);
    setPage(1);
    setSelectedIds(new Set());
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  return (
    <div>
      <AppPageHeader
        title="Device Management"
        description="Monitor and manage your air quality monitoring devices"
      >
        <Button
          size="lg"
          onClick={form.openCreate}
          className="flex cursor-pointer items-center border-none shadow-md hover:shadow-lg"
        >
          <PlusIcon /> Add Device
        </Button>
      </AppPageHeader>

      <div className="bg-card mt-8 rounded-xl border shadow-sm">
        <DeviceToolbar
          search={search}
          total={total}
          view={view}
          onSearchChange={handleSearchChange}
          onViewChange={setView}
        />

        <div>
          {isLoading ? (
            <LoadingState message="Loading devices..." />
          ) : devices.length === 0 ? (
            <DeviceEmptyState
              hasSearch={hasSearchQuery}
              searchQuery={search}
              onClearSearch={() => handleSearchChange('')}
              onCreate={form.openCreate}
            />
          ) : view === 'table' ? (
            <DeviceTable
              data={devices}
              selectedIds={selectedIds}
              onSelect={setSelectedIds}
              onDetail={detail.open}
              onEdit={form.openEdit}
              onDelete={deleteDialog.open}
            />
          ) : (
            <DeviceGrid
              data={devices}
              selectedIds={selectedIds}
              onSelect={setSelectedIds}
              onEdit={form.openEdit}
              onDelete={deleteDialog.open}
            />
          )}
        </div>

        {totalPages > 0 && (
          <div className="border-t p-4">
            <AppPagination
              currentPage={page}
              totalPages={totalPages}
              pageSize={limit}
              totalItems={total}
              onPageChange={handlePageChange}
              onPageSizeChange={handlePageSizeChange}
            />
          </div>
        )}
      </div>

      <DeviceDetailDialog {...detail.dialogProps} />
      <DeviceFormDialog {...form.dialogProps} />
      <DeviceDeleteDialog {...deleteDialog.dialogProps} />
    </div>
  );
}

import { AppPageHeader } from '@/components/app-page-header';
import { Button } from '@/components/ui/button';
import { AppPagination } from '@/components/app-pagination';
import { LoadingState } from '@/components/loading-state';
import { createFileRoute } from '@tanstack/react-router';
import { PlusIcon } from 'lucide-react';
import { useState } from 'react';
import { ParameterToolbar } from '@/features/parameters/components/parameter-toolbar';
import { ParameterEmptyState } from '@/features/parameters/components/parameter-empty-state';
import { ParameterTable } from '@/features/parameters/components/parameter-table';
import { ParameterGrid } from '@/features/parameters/components/parameter-grid';
import { ParameterFormDialog } from '@/features/parameters/components/dialogs/parameter-form-dialog';
import { ParameterDetailDialog } from '@/features/parameters/components/dialogs/parameter-detail-dialog';
import { ParameterDeleteDialog } from '@/features/parameters/components/dialogs/parameter-delete-dialog';
import { useParameters } from '@/features/parameters/hooks/useParameters';
import { useParameterForm } from '@/features/parameters/hooks/useParameterForm';
import { useParameterDetail } from '@/features/parameters/hooks/useParameterDetail';
import { useParameterDelete } from '@/features/parameters/hooks/useParameterDelete';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export const Route = createFileRoute('/parameters/')({
  component: RouteComponent,
  staticData: {
    breadcrumb: [{ label: 'Dashboard', to: '/' }, { label: 'Parameters' }],
  },
});

function RouteComponent() {
  const {
    pollutantParameters,
    environmentParameters,
    isLoading,
    total,
    totalPages,
    page,
    limit,
    search,
    activeTab,
    setSearch,
    setPage,
    setLimit,
    setActiveTab,
  } = useParameters();

  const form = useParameterForm();
  const detail = useParameterDetail();
  const deleteDialog = useParameterDelete();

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
        title="Parameter Management"
        description="Manage air quality parameters"
      >
        <Button
          size="lg"
          onClick={form.openCreate}
          className="flex cursor-pointer items-center border-none shadow-md hover:shadow-lg"
        >
          <PlusIcon /> Add Parameter
        </Button>
      </AppPageHeader>

      <Tabs
        defaultValue="pollutant"
        value={activeTab}
        onValueChange={(v) => {
          setActiveTab(v as 'pollutant' | 'environment');
          setPage(1);
        }}
        className="mt-8 w-full"
      >
        <TabsList variant="line" className="ml-4">
          <TabsTrigger value="pollutant" className="cursor-pointer">
            Pollutants ({pollutantParameters.length})
          </TabsTrigger>
          <TabsTrigger value="environment" className="cursor-pointer">
            Environment ({environmentParameters.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pollutant">
          <div className="bg-card rounded-xl border shadow-sm">
            <ParameterToolbar
              search={search}
              total={total}
              view={view}
              onSearchChange={handleSearchChange}
              onViewChange={setView}
            />

            <div>
              {isLoading ? (
                <LoadingState message="Loading pollutants..." />
              ) : pollutantParameters.length === 0 ? (
                <ParameterEmptyState
                  hasSearch={hasSearchQuery}
                  searchQuery={search}
                  onClearSearch={() => handleSearchChange('')}
                  onCreate={form.openCreate}
                />
              ) : view === 'table' ? (
                <ParameterTable
                  data={pollutantParameters}
                  selectedIds={selectedIds}
                  onSelect={setSelectedIds}
                  onEdit={form.openEdit}
                  onDelete={deleteDialog.open}
                  onDetail={detail.open}
                />
              ) : (
                <ParameterGrid
                  data={pollutantParameters}
                  selectedIds={selectedIds}
                  onSelect={setSelectedIds}
                  onEdit={form.openEdit}
                  onDelete={deleteDialog.open}
                  onDetail={detail.open}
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
        </TabsContent>

        <TabsContent value="environment">
          <div className="bg-card rounded-xl border shadow-sm">
            <ParameterToolbar
              search={search}
              total={total}
              view={view}
              onSearchChange={handleSearchChange}
              onViewChange={setView}
            />

            <div>
              {isLoading ? (
                <LoadingState message="Loading environments..." />
              ) : environmentParameters.length === 0 ? (
                <ParameterEmptyState
                  hasSearch={hasSearchQuery}
                  searchQuery={search}
                  onClearSearch={() => handleSearchChange('')}
                  onCreate={form.openCreate}
                />
              ) : view === 'table' ? (
                <ParameterTable
                  data={environmentParameters}
                  selectedIds={selectedIds}
                  onSelect={setSelectedIds}
                  onEdit={form.openEdit}
                  onDelete={deleteDialog.open}
                  onDetail={detail.open}
                />
              ) : (
                <ParameterGrid
                  data={environmentParameters}
                  selectedIds={selectedIds}
                  onSelect={setSelectedIds}
                  onEdit={form.openEdit}
                  onDelete={deleteDialog.open}
                  onDetail={detail.open}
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
        </TabsContent>
      </Tabs>

      <ParameterFormDialog {...form.dialogProps} />
      <ParameterDetailDialog {...detail.dialogProps} />
      <ParameterDeleteDialog {...deleteDialog.dialogProps} />
    </div>
  );
}

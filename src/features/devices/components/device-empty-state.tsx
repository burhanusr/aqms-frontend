import { EmptyState } from '@/components/empty-state';
import { Button } from '@/components/ui/button';
import { HardDriveIcon, PlusIcon, SearchXIcon } from 'lucide-react';

interface DeviceEmptyStateProps {
  hasSearch: boolean;
  searchQuery?: string;
  onClearSearch: () => void;
  onCreate: () => void;
}

export function DeviceEmptyState({
  hasSearch,
  searchQuery,
  onClearSearch,
  onCreate,
}: DeviceEmptyStateProps) {
  if (hasSearch) {
    return (
      <EmptyState
        icon={SearchXIcon}
        title="No devices found"
        description={`No devices match your search "${searchQuery}". Try a different search term.`}
      >
        <Button
          variant="outline"
          onClick={onClearSearch}
          className="cursor-pointer"
        >
          Clear search
        </Button>
      </EmptyState>
    );
  }

  return (
    <EmptyState
      icon={HardDriveIcon}
      title="No devices yet"
      description="Get started by adding your first device to monitor and manage."
    >
      <Button
        onClick={onCreate}
        className="cursor-pointer border-none shadow-md hover:shadow-lg"
      >
        <PlusIcon />
        Add Device
      </Button>
    </EmptyState>
  );
}

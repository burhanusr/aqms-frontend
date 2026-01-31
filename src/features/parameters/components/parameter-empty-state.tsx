import { EmptyState } from '@/components/empty-state';
import { Button } from '@/components/ui/button';
import { PlusIcon, SearchXIcon, WindIcon } from 'lucide-react';

interface ParameterEmptyStateProps {
  hasSearch: boolean;
  searchQuery?: string;
  onClearSearch: () => void;
  onCreate: () => void;
}

export function ParameterEmptyState({
  hasSearch,
  searchQuery,
  onClearSearch,
  onCreate,
}: ParameterEmptyStateProps) {
  if (hasSearch) {
    return (
      <EmptyState
        icon={SearchXIcon}
        title="No parameters found"
        description={`No parameters match your search "${searchQuery}". Try a different search term.`}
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
      icon={WindIcon}
      title="No parameters yet"
      description="Get started by adding your first parameter to monitor."
    >
      <Button
        onClick={onCreate}
        className="cursor-pointer border-none shadow-md hover:shadow-lg"
      >
        <PlusIcon />
        Add Parameter
      </Button>
    </EmptyState>
  );
}

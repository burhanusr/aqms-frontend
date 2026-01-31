import { Button } from '@/components/ui/button';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@/components/ui/input-group';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { FunnelIcon, Grid2X2Icon, SearchIcon, TableIcon } from 'lucide-react';

interface ParameterToolbarProps {
  search: string;
  total: number;
  view: 'grid' | 'table';
  onSearchChange: (value: string) => void;
  onViewChange: (view: 'grid' | 'table') => void;
}

export function ParameterToolbar({
  search,
  total,
  view,
  onSearchChange,
  onViewChange,
}: ParameterToolbarProps) {
  return (
    <div className="flex items-center gap-4 border-b p-4">
      <div className="flex-1">
        <InputGroup className="max-w-xs">
          <InputGroupInput
            placeholder="Search parameters..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>
      </div>

      <div className="flex items-center gap-2">
        {total > 0 && (
          <span className="text-sm text-gray-600">
            {total} parameter{total !== 1 ? 's' : ''}
          </span>
        )}

        <Button size="icon" variant="outline" className="cursor-pointer">
          <FunnelIcon />
        </Button>

        <ToggleGroup
          type="single"
          value={view}
          onValueChange={(v) => v && onViewChange(v as any)}
          variant="outline"
        >
          <ToggleGroupItem className="cursor-pointer" value="table">
            <TableIcon className="h-4 w-4" />
          </ToggleGroupItem>
          <ToggleGroupItem className="cursor-pointer" value="grid">
            <Grid2X2Icon className="h-4 w-4" />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
    </div>
  );
}

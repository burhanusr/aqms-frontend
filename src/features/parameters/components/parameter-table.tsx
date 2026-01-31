import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Parameter } from '@/types/parameter.types';
import { formatDate } from 'date-fns';
import { EyeIcon, PencilIcon, Trash2Icon } from 'lucide-react';

interface ParameterTableProps {
  data: Parameter[];
  selectedIds: Set<number>;
  onSelect: (ids: Set<number>) => void;
  onEdit: (parameter: Parameter) => void;
  onDelete: (parameter: Parameter) => void;
  onDetail: (parameter: Parameter) => void;
}

export function ParameterTable({
  data,
  selectedIds,
  onSelect,
  onEdit,
  onDelete,
  onDetail,
}: ParameterTableProps) {
  const toggleRow = (id: number) => {
    const next = new Set(selectedIds);
    next.has(id) ? next.delete(id) : next.add(id);
    onSelect(next);
  };

  const toggleAll = () => {
    onSelect(
      selectedIds.size === data.length
        ? new Set()
        : new Set(data.map((row) => row.id)),
    );
  };

  const allSelected = data.length > 0 && selectedIds.size === data.length;

  return (
    <Table className="border-b">
      <TableHeader className="bg-slate-50">
        <TableRow>
          <TableHead className="w-10 px-6">
            <Checkbox
              checked={
                allSelected
                  ? true
                  : selectedIds.size > 0
                    ? 'indeterminate'
                    : false
              }
              onCheckedChange={toggleAll}
              aria-label="Select all rows"
              className="cursor-pointer"
            />
          </TableHead>
          <TableHead className="px-4">Code</TableHead>
          <TableHead className="px-4">Name</TableHead>
          <TableHead className="px-4">Unit</TableHead>
          <TableHead className="px-4">Averaging Time</TableHead>
          <TableHead className="px-4">Index Standard</TableHead>
          <TableHead className="px-4">Created</TableHead>
          <TableHead className="px-6 text-right"></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((row) => (
          <TableRow key={row.id} className="hover:bg-slate-50">
            <TableCell className="px-6">
              <Checkbox
                checked={selectedIds.has(row.id)}
                onCheckedChange={() => toggleRow(row.id)}
                aria-label={`Select ${row.name}`}
                className="cursor-pointer"
              />
            </TableCell>

            <TableCell className="px-4 font-mono text-sm font-semibold">
              {row.code}
            </TableCell>

            <TableCell className="px-4 font-medium">{row.name}</TableCell>

            <TableCell className="px-4 text-sm text-gray-600">
              {row.unit}
            </TableCell>

            <TableCell className="px-4 text-sm">
              {row.averagingTime ? (
                `${row.averagingTime / 60} jam`
              ) : (
                <span className="text-gray-400">—</span>
              )}
            </TableCell>

            <TableCell className="px-4">
              {row.indexStandard ? (
                <div>
                  <div className="text-sm font-medium">
                    {row.indexStandard.code}
                  </div>
                  <div className="text-xs text-gray-500">
                    {row.indexStandard.name}
                  </div>
                </div>
              ) : (
                <span className="text-sm text-gray-400">No standard</span>
              )}
            </TableCell>

            <TableCell className="px-4 text-sm text-gray-600">
              {formatDate(row.createdAt, 'dd MMMM yyyy')}
            </TableCell>

            <TableCell className="px-6">
              <div className="flex justify-end gap-2">
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => onDetail(row)}
                  className="cursor-pointer"
                  title="View details"
                >
                  <EyeIcon className="size-4" />
                </Button>

                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => onEdit(row)}
                  className="cursor-pointer"
                >
                  <PencilIcon className="size-4" />
                </Button>

                <Button
                  size="icon"
                  variant="destructive"
                  onClick={() => onDelete(row)}
                  className="cursor-pointer"
                >
                  <Trash2Icon className="size-4" />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

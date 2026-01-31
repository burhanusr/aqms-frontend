import { Badge } from '@/components/ui/badge';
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
import { Device } from '@/types/device.types';
import { formatDate } from '@/lib/utils';
import { EyeIcon, PencilIcon, Trash2Icon } from 'lucide-react';

interface DeviceTableProps {
  data: Device[];
  selectedIds: Set<number>;
  onSelect: (ids: Set<number>) => void;
  onDetail: (device: Device) => void;
  onEdit: (device: Device) => void;
  onDelete: (device: Device) => void;
}

export function DeviceTable({
  data,
  selectedIds,
  onSelect,
  onDetail,
  onEdit,
  onDelete,
}: DeviceTableProps) {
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
          <TableHead className="px-4">ID</TableHead>
          <TableHead className="px-4">Name</TableHead>
          <TableHead className="px-4">Location</TableHead>
          <TableHead className="px-4">Status</TableHead>
          <TableHead className="px-4">Sensors</TableHead>
          <TableHead className="px-4">Last Update</TableHead>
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

            <TableCell className="px-4 font-mono text-sm">{row.code}</TableCell>

            <TableCell className="px-4 font-medium">{row.name}</TableCell>

            <TableCell className="px-4">{row.location}</TableCell>

            <TableCell className="px-4">
              {row.isActive ? (
                <Badge className="bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300">
                  Active
                </Badge>
              ) : (
                <Badge className="bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300">
                  Not Active
                </Badge>
              )}
            </TableCell>

            <TableCell className="px-4">
              {row.sensorCount > 0 ? (
                <Badge variant="outline" className="text-xs">
                  {row.sensorCount} sensors
                </Badge>
              ) : (
                <span className="text-sm text-gray-400">No sensors</span>
              )}
            </TableCell>

            <TableCell className="px-4 text-sm text-gray-600">
              {formatDate(row.updatedAt)}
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

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Device } from '@/types/device.types';
import { formatDate } from '@/lib/utils';
import {
  ActivityIcon,
  ClockIcon,
  MapPinIcon,
  PencilIcon,
  Trash2Icon,
} from 'lucide-react';

interface DeviceGridProps {
  data: Device[];
  selectedIds: Set<number>;
  onSelect: (ids: Set<number>) => void;
  onEdit: (device: Device) => void;
  onDelete: (device: Device) => void;
}

export function DeviceGrid({
  data,
  selectedIds,
  onSelect,
  onEdit,
  onDelete,
}: DeviceGridProps) {
  const toggleRow = (id: number) => {
    const next = new Set(selectedIds);
    next.has(id) ? next.delete(id) : next.add(id);
    onSelect(next);
  };

  return (
    <div className="grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3">
      {data.map((device) => (
        <Card
          key={device.id}
          className="relative overflow-hidden transition-shadow hover:shadow-md"
        >
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="mb-1 flex items-center gap-2">
                  <h3 className="text-lg font-semibold">{device.name}</h3>
                  {device.isActive ? (
                    <Badge className="bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300">
                      Active
                    </Badge>
                  ) : (
                    <Badge className="bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300">
                      Inactive
                    </Badge>
                  )}
                </div>
                <p className="font-mono text-sm text-gray-500">{device.code}</p>
              </div>

              <Checkbox
                checked={selectedIds.has(device.id)}
                onCheckedChange={() => toggleRow(device.id)}
                aria-label={`Select ${device.name}`}
                className="cursor-pointer"
              />
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="flex items-center gap-2 text-sm">
              <MapPinIcon className="h-4 w-4 text-gray-400" />
              <span className="text-gray-600">{device.location}</span>
            </div>

            <div className="flex items-center gap-2 text-sm">
              <ActivityIcon className="h-4 w-4 text-gray-400" />
              {device.sensorCount > 0 ? (
                <Badge variant="outline" className="text-xs">
                  {device.sensorCount} sensors
                </Badge>
              ) : (
                <span className="text-sm text-gray-400">
                  No sensors configured
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 text-sm">
              <ClockIcon className="h-4 w-4 text-gray-400" />
              <span className="text-gray-600">
                Updated {formatDate(device.updatedAt)}
              </span>
            </div>

            <div className="flex gap-2 border-t pt-2">
              <Button
                variant="outline"
                className="flex-1 cursor-pointer"
                onClick={() => onEdit(device)}
              >
                <PencilIcon className="mr-2 h-4 w-4" />
                Edit
              </Button>
              <Button
                variant="destructive"
                className="flex-1 cursor-pointer"
                onClick={() => onDelete(device)}
              >
                <Trash2Icon className="mr-2 h-4 w-4" />
                Delete
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

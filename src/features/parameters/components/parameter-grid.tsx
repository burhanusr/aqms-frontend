import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Parameter } from '@/types/parameter.types';
import {
  BarChart3Icon,
  ClockIcon,
  EyeIcon,
  PencilIcon,
  RulerIcon,
  Trash2Icon,
} from 'lucide-react';

interface ParameterGridProps {
  data: Parameter[];
  selectedIds: Set<number>;
  onSelect: (ids: Set<number>) => void;
  onEdit: (parameter: Parameter) => void;
  onDelete: (parameter: Parameter) => void;
  onDetail: (parameter: Parameter) => void;
}

export function ParameterGrid({
  data,
  selectedIds,
  onSelect,
  onEdit,
  onDelete,
  onDetail,
}: ParameterGridProps) {
  const toggleRow = (id: number) => {
    const next = new Set(selectedIds);
    next.has(id) ? next.delete(id) : next.add(id);
    onSelect(next);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3">
      {data.map((parameter) => (
        <Card
          key={parameter.id}
          className="relative overflow-hidden transition-shadow hover:shadow-md"
        >
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="mb-1 flex items-center gap-2">
                  <h3 className="text-lg font-semibold">{parameter.name}</h3>
                  <Badge variant="outline" className="font-mono text-xs">
                    {parameter.code}
                  </Badge>
                </div>
                <p className="text-sm text-gray-500">{parameter.unit}</p>
              </div>
              <Checkbox
                checked={selectedIds.has(parameter.id)}
                onCheckedChange={() => toggleRow(parameter.id)}
                aria-label={`Select ${parameter.name}`}
                className="cursor-pointer"
              />
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="flex items-center gap-2 text-sm">
              <ClockIcon className="h-4 w-4 text-gray-400" />
              <span className="text-gray-600">
                {parameter.averagingTime || 'No averaging time'}
              </span>
            </div>

            <div>
              <div className="mb-2 flex items-center gap-2">
                <BarChart3Icon className="h-4 w-4 text-gray-400" />
                <span className="text-sm font-medium text-gray-700">
                  Index Standard
                </span>
              </div>
              {parameter.indexStandard ? (
                <div className="ml-6">
                  <Badge variant="outline" className="font-mono">
                    {parameter.indexStandard.code}
                  </Badge>
                  <p className="mt-1 text-xs text-gray-500">
                    {parameter.indexStandard.name}
                  </p>
                </div>
              ) : (
                <p className="ml-6 text-sm text-gray-400">
                  No standard configured
                </p>
              )}
            </div>

            <div className="flex items-center gap-2 text-sm">
              <RulerIcon className="h-4 w-4 text-gray-400" />
              <span className="text-gray-600">
                Created {formatDate(parameter.createdAt)}
              </span>
            </div>

            <div className="flex gap-2 border-t pt-2">
              <Button
                variant="outline"
                className="flex-1 cursor-pointer"
                onClick={() => onDetail(parameter)}
              >
                <EyeIcon className="mr-2 h-4 w-4" />
                Details
              </Button>
              <Button
                variant="outline"
                className="cursor-pointer"
                onClick={() => onEdit(parameter)}
              >
                <PencilIcon className="h-4 w-4" />
              </Button>
              <Button
                variant="destructive"
                className="cursor-pointer"
                onClick={() => onDelete(parameter)}
              >
                <Trash2Icon className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

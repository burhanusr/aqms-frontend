import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { getReadableTextColor } from '@/lib/utils';
import { IndexStandardRange } from '@/types/aq-index.types';
import { AlertCircle } from 'lucide-react';

interface BreakpointsTableProps {
  ranges: IndexStandardRange[];
  getBreakpointValue: (
    rangeId: number,
    field: 'cLow' | 'cHigh',
  ) => string | number;
  onBreakpointChange: (
    rangeId: number,
    field: 'cLow' | 'cHigh',
    value: string,
  ) => void;
}

export function BreakpointsTable({
  ranges,
  getBreakpointValue,
  onBreakpointChange,
}: BreakpointsTableProps) {
  const hasValidationError = (rangeId: number): boolean => {
    const cLowValue = getBreakpointValue(rangeId, 'cLow');
    const cHighValue = getBreakpointValue(rangeId, 'cHigh');

    const cLow = cLowValue === '' ? 0 : Number(cLowValue);
    const cHigh = cHighValue === '' ? 0 : Number(cHighValue);

    // Error if both are filled and cHigh < cLow
    return cLowValue !== '' && cHighValue !== '' && cHigh < cLow;
  };

  const isBothZero = (rangeId: number): boolean => {
    const cLowValue = getBreakpointValue(rangeId, 'cLow');
    const cHighValue = getBreakpointValue(rangeId, 'cHigh');

    return cLowValue === '' && cHighValue === '';
  };

  return (
    <div className="space-y-2">
      {/* Validation warnings */}
      <div className="space-y-2">
        {ranges.map((range) => {
          const hasError = hasValidationError(range.id);
          const cLowValue = getBreakpointValue(range.id, 'cLow');
          const cHighValue = getBreakpointValue(range.id, 'cHigh');
          const cLow = cLowValue === '' ? 0 : Number(cLowValue);
          const cHigh = cHighValue === '' ? 0 : Number(cHighValue);

          if (!hasError) return null;

          return (
            <div
              key={`error-${range.id}`}
              className="flex items-start gap-3 rounded-md border border-red-200 bg-red-50 p-3"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-red-600" />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <Badge
                    style={{
                      backgroundColor: range.color,
                      color: getReadableTextColor(range.color),
                    }}
                    className="border-none text-xs"
                  >
                    {range.category}
                  </Badge>
                  <p className="font-medium text-red-900">Invalid range</p>
                </div>
                <p className="mt-1 text-xs text-red-700">
                  Concentration High ({cHigh}) cannot be less than Concentration
                  Low ({cLow}). Please adjust the values.
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="overflow-x-auto rounded-lg border">
        <Table className="border-y">
          <TableHeader>
            <TableRow className="bg-slate-50">
              <TableHead className="w-[140px]">Category</TableHead>
              <TableHead className="min-w-[200px]">Description</TableHead>
              <TableHead className="w-[100px] text-center">Index Low</TableHead>
              <TableHead className="w-[100px] text-center">
                Index High
              </TableHead>
              <TableHead className="w-[120px] text-center">
                Conc. Low <span className="text-red-500">*</span>
              </TableHead>
              <TableHead className="w-[120px] text-center">
                Conc. High <span className="text-red-500">*</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ranges.map((range) => {
              const hasError = hasValidationError(range.id);
              const isEmpty = isBothZero(range.id);

              return (
                <TableRow
                  key={range.id}
                  style={{ borderLeft: `4px solid ${range.color}` }}
                  className={hasError ? 'bg-red-50/50' : ''}
                >
                  <TableCell>
                    <Badge
                      style={{
                        backgroundColor: range.color,
                        color: getReadableTextColor(range.color),
                      }}
                      className="border-none"
                    >
                      {range.category}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-gray-600">
                    {range.description}
                  </TableCell>
                  <TableCell className="text-center font-mono text-sm font-medium">
                    {range.iLow}
                  </TableCell>
                  <TableCell className="text-center font-mono text-sm font-medium">
                    {range.iHigh}
                  </TableCell>
                  <TableCell className="text-center">
                    <Input
                      type="number"
                      step="0.1"
                      min="0"
                      placeholder="0"
                      value={getBreakpointValue(range.id, 'cLow')}
                      onChange={(e) =>
                        onBreakpointChange(range.id, 'cLow', e.target.value)
                      }
                      className={`text-center font-mono ${
                        hasError
                          ? 'border-red-500 focus-visible:ring-red-500'
                          : isEmpty
                            ? 'border-amber-300 focus-visible:ring-amber-500'
                            : ''
                      }`}
                      required
                    />
                  </TableCell>
                  <TableCell className="text-center">
                    <Input
                      type="number"
                      step="0.1"
                      min="0"
                      placeholder="0"
                      value={getBreakpointValue(range.id, 'cHigh')}
                      onChange={(e) =>
                        onBreakpointChange(range.id, 'cHigh', e.target.value)
                      }
                      className={`text-center font-mono ${
                        hasError
                          ? 'border-red-500 focus-visible:ring-red-500'
                          : isEmpty
                            ? 'border-amber-300 focus-visible:ring-amber-500'
                            : ''
                      }`}
                      required
                    />
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

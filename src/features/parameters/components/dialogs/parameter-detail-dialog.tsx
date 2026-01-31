import {
  AppDialog,
  AppDialogContent,
  AppDialogFooter,
  AppDialogHeader,
} from '@/components/app-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { getReadableTextColor } from '@/lib/utils';
import { ParameterDetail } from '@/types/parameter.types';
import { formatDate } from 'date-fns';
import {
  BarChart3Icon,
  CalendarIcon,
  ClockIcon,
  InfoIcon,
  LeafIcon,
  RulerIcon,
  TagIcon,
  TrendingUpIcon,
  WindIcon,
} from 'lucide-react';

interface ParameterDetailDialogProps {
  target: ParameterDetail | null;
  loading: boolean;
  onClose: () => void;
}

export function ParameterDetailDialog({
  target,
  loading,
  onClose,
}: ParameterDetailDialogProps) {
  const getParameterIcon = () => {
    if (target?.type === 'ENVIRONMENT') {
      return <LeafIcon className="h-6 w-6" />;
    }
    return <WindIcon className="h-6 w-6" />;
  };

  const getParameterTypeLabel = () => {
    if (target?.type === 'ENVIRONMENT') {
      return 'Environment Parameter';
    }
    return 'Pollutant Parameter';
  };

  return (
    <AppDialog open={!!target} onOpenChange={onClose} size="5xl">
      <AppDialogHeader
        icon={getParameterIcon()}
        title={target?.name ?? ''}
        subtitle={getParameterTypeLabel()}
      />

      <AppDialogContent loading={loading} loadingMessage="Loading details...">
        {target && (
          <div className="space-y-6">
            {/* Basic Information Card */}
            <Card className="gap-0 p-0">
              <CardHeader className="p-4">
                <div className="flex items-center gap-2">
                  <InfoIcon className="h-5 w-5 text-blue-600" />
                  <h3 className="font-semibold">Basic Information</h3>
                </div>
              </CardHeader>

              <CardContent className="p-0">
                <div className="grid gap-6 border-t p-4 md:grid-cols-2">
                  {/* Left Column */}
                  <div className="space-y-4">
                    {/* Parameter Name & Code */}
                    <div className="flex items-start gap-3">
                      <TagIcon className="mt-1 h-5 w-5 text-gray-400" />
                      <div className="flex-1">
                        <p className="text-xs font-medium text-gray-500">
                          Parameter Identification
                        </p>
                        <div className="mt-1 flex flex-wrap items-center gap-2">
                          <p className="text-lg font-semibold">{target.name}</p>
                          <Badge variant="outline" className="font-mono">
                            {target.code}
                          </Badge>
                          <Badge
                            variant={
                              target.type === 'POLLUTANT'
                                ? 'default'
                                : 'secondary'
                            }
                            className="font-medium"
                          >
                            {target.type === 'POLLUTANT'
                              ? 'Pollutant'
                              : 'Environment'}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    {/* Unit of Measurement */}
                    <div className="flex items-start gap-3">
                      <RulerIcon className="mt-1 h-5 w-5 text-gray-400" />
                      <div className="flex-1">
                        <p className="text-xs font-medium text-gray-500">
                          Unit of Measurement
                        </p>
                        <p className="mt-1 text-base font-medium">
                          {target.unit}
                        </p>
                      </div>
                    </div>

                    {/* Averaging Time */}
                    <div className="flex items-start gap-3">
                      <ClockIcon className="mt-1 h-5 w-5 text-gray-400" />
                      <div className="flex-1">
                        <p className="text-xs font-medium text-gray-500">
                          Averaging Time
                        </p>
                        {target.averagingTime ? (
                          <p className="mt-1 text-base font-medium">
                            {target.averagingTime}
                          </p>
                        ) : (
                          <div className="mt-1">
                            <Badge variant="outline" className="text-gray-600">
                              Real-time Measurement
                            </Badge>
                            <p className="mt-1 text-xs text-gray-500">
                              No time averaging required
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-4">
                    {/* Indexable Status */}
                    <div className="flex items-start gap-3">
                      <BarChart3Icon className="mt-1 h-5 w-5 text-gray-400" />
                      <div className="flex-1">
                        <p className="text-xs font-medium text-gray-500">
                          Air Quality Indexing
                        </p>
                        <div className="mt-1">
                          <Badge
                            variant={
                              target.isIndexable ? 'default' : 'secondary'
                            }
                            className="font-medium"
                          >
                            {target.isIndexable ? 'Indexable' : 'Non-indexable'}
                          </Badge>
                          <p className="mt-1 text-xs text-gray-500">
                            {target.isIndexable
                              ? 'Used for air quality index calculation'
                              : 'Not used in air quality index calculation'}
                          </p>
                        </div>

                        {target.isIndexable &&
                          target.breakpoints?.length > 0 && (
                            <div className="mt-3 rounded-md bg-blue-50 p-3">
                              <p className="text-xs font-medium text-blue-900">
                                Index Standard
                              </p>
                              <div className="mt-1 flex items-center gap-2">
                                <Badge className="font-mono shadow-sm">
                                  {target.breakpoints[0].indexStandard.code}
                                </Badge>
                                <span className="text-sm font-medium text-blue-800">
                                  {target.breakpoints[0].indexStandard.name}
                                </span>
                              </div>
                            </div>
                          )}
                      </div>
                    </div>

                    {/* Timestamps */}
                    <div className="flex items-start gap-3">
                      <CalendarIcon className="mt-1 h-5 w-5 text-gray-400" />
                      <div className="flex-1">
                        <p className="text-xs font-medium text-gray-500">
                          Record Information
                        </p>
                        <div className="mt-1 space-y-1 text-sm">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Created:</span>
                            <span className="font-medium">
                              {formatDate(target.createdAt, 'dd MMMM yyyy')}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Updated:</span>
                            <span className="font-medium">
                              {formatDate(target.updatedAt, 'dd MMMM yyyy')}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Breakpoints or Info Card */}
            {target.isIndexable && target.breakpoints?.length > 0 ? (
              <Card className="gap-0 p-0">
                <CardHeader className="p-4">
                  <div className="flex items-center gap-2">
                    <TrendingUpIcon className="h-5 w-5 text-blue-600" />
                    <h3 className="font-semibold">Air Quality Breakpoints</h3>
                    <Badge variant="outline" className="ml-auto">
                      {target.breakpoints.length} Categories
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <Table className="border-y">
                      <TableHeader>
                        <TableRow className="bg-slate-50">
                          <TableHead>Category</TableHead>
                          <TableHead>Description</TableHead>
                          <TableHead className="text-center">
                            Index Low
                          </TableHead>
                          <TableHead className="text-center">
                            Index High
                          </TableHead>
                          <TableHead className="text-center">
                            Conc. Low
                          </TableHead>
                          <TableHead className="text-center">
                            Conc. High
                          </TableHead>
                        </TableRow>
                      </TableHeader>

                      <TableBody>
                        {target.breakpoints.map((bp) => (
                          <TableRow
                            key={bp.id}
                            style={{ borderLeft: `4px solid ${bp.color}` }}
                            className="hover:bg-slate-50"
                          >
                            <TableCell>
                              <Badge
                                style={{
                                  backgroundColor: bp.color,
                                  color: getReadableTextColor(bp.color),
                                }}
                              >
                                {bp.category}
                              </Badge>
                            </TableCell>
                            <TableCell className="max-w-xs text-sm text-gray-600">
                              {bp.description}
                            </TableCell>
                            <TableCell className="text-center font-mono text-sm font-medium">
                              {bp.iLow}
                            </TableCell>
                            <TableCell className="text-center font-mono text-sm font-medium">
                              {bp.iHigh}
                            </TableCell>
                            <TableCell className="text-center font-mono text-sm font-medium">
                              {bp.cLow}
                            </TableCell>
                            <TableCell className="text-center font-mono text-sm font-medium">
                              {bp.cHigh}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-2 border-dashed">
                <CardContent className="py-12">
                  <div className="mx-auto max-w-md text-center">
                    {target.type === 'ENVIRONMENT' ? (
                      <>
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
                          <LeafIcon className="h-8 w-8 text-green-600" />
                        </div>
                        <h4 className="mt-4 text-lg font-semibold text-gray-900">
                          Environmental Monitoring Parameter
                        </h4>
                        <p className="mt-2 text-sm text-gray-600">
                          This parameter is used for general environmental
                          monitoring and does not contribute to air quality
                          index calculations.
                        </p>
                        <div className="mt-6 grid gap-3 text-left">
                          <div className="rounded-lg bg-gray-50 p-3">
                            <p className="text-xs font-medium text-gray-700">
                              Purpose
                            </p>
                            <p className="mt-1 text-sm text-gray-600">
                              Tracks environmental conditions such as
                              temperature, humidity, or atmospheric composition
                            </p>
                          </div>
                          <div className="rounded-lg bg-gray-50 p-3">
                            <p className="text-xs font-medium text-gray-700">
                              Usage
                            </p>
                            <p className="mt-1 text-sm text-gray-600">
                              Data is collected for analysis and reporting but
                              doesn't affect air quality ratings
                            </p>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <BarChart3Icon className="mx-auto h-12 w-12 text-gray-300" />
                        <h4 className="mt-4 text-lg font-semibold text-gray-900">
                          No Breakpoints Configured
                        </h4>
                        <p className="mt-2 text-sm text-gray-600">
                          This pollutant parameter doesn't have air quality
                          breakpoints configured yet.
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          Add breakpoints to enable air quality indexing for
                          this parameter.
                        </p>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </AppDialogContent>

      <AppDialogFooter>
        <Button variant="outline" onClick={onClose} className="cursor-pointer">
          Close
        </Button>
      </AppDialogFooter>
    </AppDialog>
  );
}

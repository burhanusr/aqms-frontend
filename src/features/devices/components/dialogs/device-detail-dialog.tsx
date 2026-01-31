import {
  AppDialog,
  AppDialogHeader,
  AppDialogContent,
  AppDialogFooter,
} from '@/components/app-dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DeviceDetail } from '@/types/device.types';
import {
  InfoIcon,
  MapPinIcon,
  ActivityIcon,
  ThermometerIcon,
  ClockIcon,
  CalendarIcon,
  ShieldCheckIcon,
  CpuIcon,
} from 'lucide-react';
import { format } from 'date-fns';

interface DeviceDetailDialogProps {
  target: DeviceDetail | null;
  loading: boolean;
  onClose: () => void;
}

export function DeviceDetailDialog({
  target,
  loading,
  onClose,
}: DeviceDetailDialogProps) {
  const open = target !== null || loading;

  return (
    <AppDialog open={open} onOpenChange={onClose} size="4xl">
      <AppDialogHeader
        icon={<InfoIcon className="h-5 w-5" />}
        title="Device Details"
        subtitle={target ? `${target.code} - ${target.name}` : 'Loading...'}
      />

      <AppDialogContent
        loading={loading}
        loadingMessage="Loading device details..."
      >
        {target && (
          <div className="space-y-6">
            {/* Basic Information Section */}
            <div className="rounded-lg border bg-gradient-to-br from-slate-50 to-slate-100/50 p-5">
              <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-slate-900">
                <ActivityIcon className="h-4 w-4 text-blue-600" />
                Basic Information
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Device Code
                  </p>
                  <p className="mt-1 font-mono text-sm font-semibold text-slate-900">
                    {target.code}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Device Name
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    {target.name}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Location</p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-slate-900">
                    <MapPinIcon className="h-3.5 w-3.5 text-slate-400" />
                    {target.location}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Status</p>
                  <div className="mt-1">
                    <Badge
                      variant={target.isActive ? 'default' : 'secondary'}
                      className={
                        target.isActive
                          ? 'bg-green-100 text-green-800 hover:bg-green-100'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-100'
                      }
                    >
                      <span
                        className={`mr-1.5 inline-block h-1.5 w-1.5 rounded-full ${
                          target.isActive ? 'bg-green-600' : 'bg-slate-400'
                        }`}
                      />
                      {target.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>

            {/* Index Standard Section */}
            <div className="rounded-lg border bg-gradient-to-br from-blue-50 to-blue-100/30 p-5">
              <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-slate-900">
                <ShieldCheckIcon className="h-4 w-4 text-blue-600" />
                Index Standard
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Standard Code
                  </p>
                  <p className="mt-1 font-mono text-sm font-semibold text-blue-900">
                    {target.indexStandard.code}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Standard Name
                  </p>
                  <p className="mt-1 text-sm font-semibold text-blue-900">
                    {target.indexStandard.name}
                  </p>
                </div>
              </div>
            </div>

            {/* Sensors Section */}
            <div className="rounded-lg border bg-white p-5">
              <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-slate-900">
                <ThermometerIcon className="h-4 w-4 text-emerald-600" />
                Configured Sensors
                <Badge variant="secondary" className="ml-auto">
                  {target.sensors.length} sensors
                </Badge>
              </h3>
              <div className="grid gap-3">
                {target.sensors.map((sensor) => (
                  <div
                    key={sensor.id}
                    className="flex items-center justify-between rounded-lg border bg-gradient-to-r from-slate-50 to-white p-4 transition-all hover:shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100">
                        <CpuIcon className="h-5 w-5 text-emerald-700" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-mono text-sm font-semibold text-slate-900">
                            {sensor.code}
                          </p>
                          <span className="text-slate-400">•</span>
                          <p className="text-sm font-medium text-slate-700">
                            {sensor.name}
                          </p>
                        </div>
                        {sensor.averagingTime && (
                          <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                            <ClockIcon className="h-3 w-3" />
                            Averaging: {sensor.averagingTime}
                          </p>
                        )}
                      </div>
                    </div>
                    <Badge
                      variant="outline"
                      className="border-emerald-200 bg-emerald-50 font-mono text-emerald-800"
                    >
                      {sensor.unit}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            {/* Metadata Section */}
            <div className="rounded-lg border bg-slate-50 p-5">
              <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-slate-900">
                <CalendarIcon className="h-4 w-4 text-slate-600" />
                Metadata
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Last Measurement
                  </p>
                  <p className="mt-1 text-sm text-slate-900">
                    {target.lastMeasurementAt
                      ? format(new Date(target.lastMeasurementAt), 'PPpp')
                      : 'No measurements yet'}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Created At
                  </p>
                  <p className="mt-1 text-sm text-slate-900">
                    {format(new Date(target.createdAt), 'PPpp')}
                  </p>
                </div>
                <div className="col-span-2">
                  <p className="text-xs font-medium text-slate-500">
                    Last Updated
                  </p>
                  <p className="mt-1 text-sm text-slate-900">
                    {format(new Date(target.updatedAt), 'PPpp')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </AppDialogContent>

      <AppDialogFooter>
        <Button variant="outline" onClick={onClose}>
          Close
        </Button>
      </AppDialogFooter>
    </AppDialog>
  );
}

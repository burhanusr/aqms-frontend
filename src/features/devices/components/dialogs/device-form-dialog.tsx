// DeviceFormDialog.tsx
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';

import { CreateDeviceRequest, Device } from '@/types/device.types';
import { Parameter } from '@/types/parameter.types';
import { Gauge } from 'lucide-react';
import {
  AppDialog,
  AppDialogContent,
  AppDialogFooter,
  AppDialogHeader,
} from '@/components/app-dialog';
import { IndexStandard } from '@/types/aq-index.types';

interface DeviceFormDialogProps {
  open: boolean;
  editing: Device | null;
  form: CreateDeviceRequest;
  setForm: (form: CreateDeviceRequest) => void;
  indexStandards: IndexStandard[];
  parameters: Parameter[];
  handleParameterToggle: (parameterId: number, checked: boolean) => void;
  isParameterSelected: (parameterId: number) => boolean;
  handleIndexChange: (indexId: string) => void; // Add this
  isSubmitting: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

export function DeviceFormDialog({
  open,
  editing,
  form,
  setForm,
  indexStandards,
  parameters,
  handleParameterToggle,
  isParameterSelected,
  handleIndexChange, // Add this
  isSubmitting,
  onClose,
  onSubmit,
}: DeviceFormDialogProps) {
  const isFormValid =
    form.code &&
    form.name &&
    form.location &&
    form.indexId &&
    form.parameterIds &&
    form.parameterIds.length > 0;

  return (
    <AppDialog open={open} onOpenChange={onClose} size="3xl">
      <AppDialogHeader
        icon={<Gauge className="h-5 w-5" />}
        title={editing ? 'Edit Device' : 'New Device'}
        subtitle={
          editing
            ? 'Update device information and configuration'
            : 'Add a new monitoring device to the system'
        }
      />

      <AppDialogContent>
        <div className="grid gap-6">
          {/* Basic Information Section */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-700">
              Basic Information
            </h3>

            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="code">Device Code *</Label>
                <Input
                  id="code"
                  placeholder="e.g., DEV001, SENSOR-A"
                  value={form.code}
                  onChange={(e) =>
                    setForm({ ...form, code: e.target.value.toUpperCase() })
                  }
                  disabled={!!editing}
                />
                {editing && (
                  <p className="text-xs text-gray-500">
                    Device code cannot be changed
                  </p>
                )}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="name">Device Name *</Label>
                <Input
                  id="name"
                  placeholder="e.g., Main Building Sensor"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="location">Location *</Label>
                <Input
                  id="location"
                  placeholder="e.g., Building A, Floor 2"
                  value={form.location}
                  onChange={(e) =>
                    setForm({ ...form, location: e.target.value })
                  }
                />
              </div>
            </div>
          </div>

          {/* Air Quality Index Section */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-700">
              Air Quality Index Standard
            </h3>

            <div className="grid gap-2">
              <Label htmlFor="airQualityIndex">Index Standard *</Label>
              <Select
                value={form.indexId}
                onValueChange={handleIndexChange} // Use the new handler
              >
                <SelectTrigger id="airQualityIndex">
                  <SelectValue placeholder="Select index standard" />
                </SelectTrigger>
                <SelectContent>
                  {indexStandards.map((standard) => (
                    <SelectItem
                      key={standard.id}
                      value={standard.id.toString()}
                    >
                      {standard.name} ({standard.code})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-sm text-gray-500">
                Choose the air quality index calculation standard for this
                device
              </p>
            </div>
          </div>

          {/* Parameters Section */}
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-gray-700">
                Monitoring Parameters *
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Select the parameters this device will monitor
              </p>
            </div>

            {!form.indexId ? (
              <div className="rounded-lg border p-8 text-center">
                <p className="text-sm text-gray-500">
                  Please select an index standard first to view available
                  parameters
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 rounded-lg border p-4">
                {parameters.length === 0 ? (
                  <p className="col-span-2 py-4 text-center text-sm text-gray-500">
                    No parameters available for the selected index standard
                  </p>
                ) : (
                  parameters.map((parameter) => (
                    <div
                      key={parameter.id}
                      className="flex items-center space-x-3 rounded-md border p-3 hover:bg-gray-50"
                    >
                      <Checkbox
                        id={`param-${parameter.id}`}
                        checked={isParameterSelected(parameter.id)}
                        onCheckedChange={(checked) =>
                          handleParameterToggle(
                            parameter.id,
                            checked as boolean,
                          )
                        }
                      />
                      <div className="flex-1">
                        <Label
                          htmlFor={`param-${parameter.id}`}
                          className="cursor-pointer text-sm font-medium"
                        >
                          {parameter.name}
                        </Label>
                        <p className="text-xs text-gray-500">
                          {parameter.code} • {parameter.unit}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {form.parameterIds && form.parameterIds.length > 0 && (
              <p className="text-sm text-gray-600">
                Selected: {form.parameterIds.length} parameter(s)
              </p>
            )}
          </div>

          {/* Status Section */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-700">
              Device Status
            </h3>

            <div className="flex items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <Label htmlFor="isActive">Active Status</Label>
                <p className="text-sm text-gray-500">
                  Enable or disable this device
                </p>
              </div>
              <Switch
                id="isActive"
                checked={form.isActive}
                onCheckedChange={(checked) =>
                  setForm({ ...form, isActive: checked })
                }
              />
            </div>
          </div>
        </div>
      </AppDialogContent>

      <AppDialogFooter>
        <Button
          variant="outline"
          onClick={onClose}
          disabled={isSubmitting}
          className="cursor-pointer"
        >
          Cancel
        </Button>
        <Button
          onClick={onSubmit}
          disabled={!isFormValid || isSubmitting}
          className="cursor-pointer"
        >
          {isSubmitting ? 'Saving...' : editing ? 'Update' : 'Create'}
        </Button>
      </AppDialogFooter>
    </AppDialog>
  );
}

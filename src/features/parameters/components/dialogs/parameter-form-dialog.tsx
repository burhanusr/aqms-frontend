import {
  AppDialog,
  AppDialogContent,
  AppDialogFooter,
  AppDialogHeader,
} from '@/components/app-dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Wind, AlertCircle, Check, Leaf } from 'lucide-react';
import { BreakpointsTable } from './breakpoints-table';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CreateParameterDTO, Parameter } from '@/types/parameter.types';

interface ParameterFormDialogProps {
  open: boolean;
  editing: Parameter | null;
  form: CreateParameterDTO;
  setForm: React.Dispatch<React.SetStateAction<CreateParameterDTO>>;
  selectedIndexId: string;
  setSelectedIndexId: (id: string) => void;
  aqiList: any[];
  selectedAqiRanges: any[];
  isSubmitting: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

export function ParameterFormDialog({
  open,
  editing,
  form,
  setForm,
  selectedIndexId,
  setSelectedIndexId,
  aqiList,
  selectedAqiRanges,
  isSubmitting,
  onClose,
  onSubmit,
}: ParameterFormDialogProps) {
  const handleTypeChange = (type: 'POLLUTANT' | 'ENVIRONMENT') => {
    if (editing) return;

    const isIndexable = type === 'POLLUTANT';

    setForm({
      ...form,
      type,
      isIndexable,
      averagingTime: isIndexable ? form.averagingTime || 1440 : null,
      breakpoints: [],
    });

    if (!isIndexable) setSelectedIndexId('');
  };

  const handleIndexChange = (indexId: string) => {
    setSelectedIndexId(indexId);
    setForm({
      ...form,
      breakpoints: [],
    });
  };

  const isFormValid =
    form.code &&
    form.name &&
    form.unit &&
    (form.type === 'ENVIRONMENT' ||
      (form.type === 'POLLUTANT' &&
        form.averagingTime &&
        selectedIndexId &&
        form.breakpoints.length > 0));

  return (
    <AppDialog open={open} onOpenChange={onClose} size="5xl">
      {/* HEADER */}
      <AppDialogHeader
        icon={
          form.type === 'POLLUTANT' ? (
            <Wind className="h-5 w-5" />
          ) : (
            <Leaf className="h-5 w-5" />
          )
        }
        title={editing ? 'Edit Parameter' : 'Create New Parameter'}
        subtitle="Configure air quality pollutant or environmental monitoring parameter"
      />

      <AppDialogContent>
        <div className="space-y-6">
          {/* STEP 1: PARAMETER TYPE */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-slate-900">
                Parameter Type
              </h3>
              <Badge variant="outline" className="text-xs">
                Step 1 of {form.type === 'POLLUTANT' ? '4' : '2'}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Card
                className={`h-fit border-2 p-0 transition-all ${
                  editing
                    ? 'cursor-not-allowed opacity-60'
                    : 'cursor-pointer hover:border-blue-200'
                } ${
                  form.type === 'POLLUTANT'
                    ? 'border-blue-500 bg-blue-50/50 shadow-sm'
                    : 'border-slate-200 hover:shadow-sm'
                }`}
                onClick={() => handleTypeChange('POLLUTANT')}
              >
                <div className="p-4">
                  <div className="mb-2 flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                          form.type === 'POLLUTANT'
                            ? 'bg-blue-500 text-white'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        <Wind className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">
                          Air Pollutant
                        </p>
                        <p className="mt-0.5 text-xs text-slate-600">
                          PM2.5, PM10, O₃, NO₂, SO₂, CO
                        </p>
                      </div>
                    </div>
                    {form.type === 'POLLUTANT' && (
                      <Check className="h-5 w-5 text-blue-600" />
                    )}
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600">
                    Requires AQI standard and concentration breakpoints
                  </p>
                </div>
              </Card>

              <Card
                className={`h-fit border-2 p-0 transition-all ${
                  editing
                    ? 'cursor-not-allowed opacity-60'
                    : 'cursor-pointer hover:border-green-200'
                } ${
                  form.type === 'ENVIRONMENT'
                    ? 'border-green-500 bg-green-50/50 shadow-sm'
                    : 'border-slate-200 hover:shadow-sm'
                }`}
                onClick={() => handleTypeChange('ENVIRONMENT')}
              >
                <div className="p-4">
                  <div className="mb-2 flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                          form.type === 'ENVIRONMENT'
                            ? 'bg-green-500 text-white'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        <Leaf className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">
                          Environmental
                        </p>
                        <p className="mt-0.5 text-xs text-slate-600">
                          Temperature, Humidity, CO₂
                        </p>
                      </div>
                    </div>
                    {form.type === 'ENVIRONMENT' && (
                      <Check className="h-5 w-5 text-green-600" />
                    )}
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600">
                    Basic monitoring without AQI calculation
                  </p>
                </div>
              </Card>
            </div>
          </div>

          {/* STEP 2: BASIC INFORMATION */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-slate-900">
                Basic Information
              </h3>
              <Badge variant="outline" className="text-xs">
                Step 2 of {form.type === 'POLLUTANT' ? '4' : '2'}
              </Badge>
            </div>

            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-3">
                <Label className="text-sm font-medium text-slate-700">
                  Code <span className="text-red-500">*</span>
                </Label>
                <Input
                  placeholder="PM25"
                  value={form.code}
                  onChange={(e) =>
                    setForm({ ...form, code: e.target.value.toUpperCase() })
                  }
                  className="mt-1.5 font-mono"
                />
                <p className="mt-1 text-xs text-slate-500">Unique identifier</p>
              </div>

              <div className="col-span-6">
                <Label className="text-sm font-medium text-slate-700">
                  Display Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  placeholder={
                    form.type === 'POLLUTANT'
                      ? 'Particulate Matter 2.5'
                      : 'Temperature'
                  }
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1.5"
                />
                <p className="mt-1 text-xs text-slate-500">
                  Human-readable name
                </p>
              </div>

              <div className="col-span-3">
                <Label className="text-sm font-medium text-slate-700">
                  Unit <span className="text-red-500">*</span>
                </Label>
                <Input
                  placeholder={form.type === 'POLLUTANT' ? 'µg/m³' : '°C'}
                  value={form.unit}
                  onChange={(e) => setForm({ ...form, unit: e.target.value })}
                  className="mt-1.5"
                />
                <p className="mt-1 text-xs text-slate-500">Measurement unit</p>
              </div>

              {form.type === 'POLLUTANT' && (
                <div className="col-span-12">
                  <Label className="text-sm font-medium text-slate-700">
                    Averaging Time <span className="text-red-500">*</span>
                  </Label>

                  <Select
                    value={form.averagingTime?.toString() ?? ''}
                    onValueChange={(value) =>
                      setForm({
                        ...form,
                        averagingTime: value ? Number(value) : null,
                      })
                    }
                  >
                    <SelectTrigger className="mt-1.5">
                      <SelectValue placeholder="Select averaging time" />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectItem value="60">1 jam</SelectItem>
                      <SelectItem value="480">8 jam</SelectItem>
                      <SelectItem value="1440">24 jam</SelectItem>
                    </SelectContent>
                  </Select>

                  <p className="mt-1 text-xs text-slate-500">
                    Averaging window used for index calculation
                  </p>
                </div>
              )}
            </div>

            {form.type === 'ENVIRONMENT' && (
              <Alert className="border-green-200 bg-green-50/50">
                <Leaf className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-sm text-slate-700">
                  Environmental parameters are monitored in real-time without
                  time averaging or AQI calculations. You can create this
                  parameter now.
                </AlertDescription>
              </Alert>
            )}
          </div>

          {/* STEP 3: AQI CONFIGURATION (Only for pollutants) */}
          {form.type === 'POLLUTANT' && (
            <>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-slate-900">
                    AQI Standard Selection
                  </h3>
                  <Badge variant="outline" className="text-xs">
                    Step 3 of 4
                  </Badge>
                </div>

                <div className="w-full">
                  <Label className="text-sm font-medium text-slate-700">
                    Select Air Quality Index{' '}
                    <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={selectedIndexId}
                    onValueChange={handleIndexChange}
                  >
                    <SelectTrigger className="mt-1.5 w-full">
                      <SelectValue placeholder="Choose an AQI standard to apply..." />
                    </SelectTrigger>
                    <SelectContent position="popper">
                      {aqiList.map((aqi) => (
                        <SelectItem key={aqi.id} value={aqi.id.toString()}>
                          <div className="flex items-center gap-2">
                            <Badge
                              variant="outline"
                              className="font-mono text-xs"
                            >
                              {aqi.code}
                            </Badge>
                            <span>{aqi.name}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="mt-1.5 text-xs text-slate-500">
                    The AQI standard defines how pollutant concentrations map to
                    index values
                  </p>
                </div>
              </div>
            </>
          )}

          {/* STEP 4: BREAKPOINTS (Only if AQI selected) */}
          {form.type === 'POLLUTANT' && selectedAqiRanges.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-slate-900">
                  Concentration Breakpoints
                </h3>
                <Badge variant="outline" className="text-xs">
                  Step 4 of 4
                </Badge>
              </div>

              <Alert className="border-blue-200 bg-blue-50/50">
                <AlertCircle className="h-4 w-4 text-blue-600" />
                <AlertDescription className="text-sm text-slate-700">
                  Define the pollutant concentration ranges that correspond to
                  each AQI category. These values determine how raw measurements
                  are converted to index values.
                </AlertDescription>
              </Alert>

              <BreakpointsTable
                ranges={selectedAqiRanges}
                onBreakpointChange={(rangeId, field, value) =>
                  setForm((prev) => {
                    const num = value.trim() === '' ? '' : parseFloat(value);
                    const existing = prev.breakpoints.find(
                      (b) => b.indexRangeId === rangeId,
                    );

                    let breakpoints = [...prev.breakpoints];

                    if (existing) {
                      // Update existing breakpoint
                      breakpoints = breakpoints.map((b) =>
                        b.indexRangeId === rangeId ? { ...b, [field]: num } : b,
                      );
                    } else {
                      // Create new breakpoint with only the field being changed
                      breakpoints.push({
                        indexRangeId: rangeId,
                        cLow: field === 'cLow' ? num : '',
                        cHigh: field === 'cHigh' ? num : '',
                      });
                    }

                    return { ...prev, breakpoints };
                  })
                }
                getBreakpointValue={(rangeId, field) => {
                  const value = form.breakpoints.find(
                    (b) => b.indexRangeId === rangeId,
                  )?.[field];
                  return value === '' || value === undefined ? '' : value;
                }}
              />
            </div>
          )}
        </div>
      </AppDialogContent>

      {/* FOOTER */}
      <AppDialogFooter>
        <Button variant="outline" onClick={onClose} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button
          onClick={onSubmit}
          disabled={!isFormValid || isSubmitting}
          className="min-w-24"
        >
          {isSubmitting ? (
            <>
              <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Saving...
            </>
          ) : (
            <>{editing ? 'Update Parameter' : 'Create Parameter'}</>
          )}
        </Button>
      </AppDialogFooter>
    </AppDialog>
  );
}

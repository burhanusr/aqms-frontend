// src/routes/index.tsx
import { createFileRoute } from '@tanstack/react-router';
import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChevronLeft,
  ChevronRight,
  MapPinIcon,
  Activity,
  Gauge,
  Wifi,
  TrendingUp,
  AlertTriangle,
  HardDriveIcon,
  Pause,
  Play,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { AppPageHeader } from '@/components/app-page-header';
import { dashboardService } from '@/services/dashboard.service';
import { LiquidGaugeProgress } from '@/components/liquid-gauge-progress';
import { adjustColorBrightness, getReadableTextColor } from '@/lib/utils';
import { LoadingState } from '@/components/loading-state';
import { EmptyState } from '@/components/empty-state';
import { formatDate } from 'date-fns';

export const Route = createFileRoute('/')({
  component: AppComponent,
  staticData: {
    breadcrumb: [{ label: 'Dashboard' }],
  },
});

// Helper function to get category from index value
const getCategoryFromIndex = (
  indexValue: number,
  ranges: Array<{
    iLow: number;
    iHigh: number;
    category: string;
    color: string;
  }>,
) => {
  const range = ranges.find(
    (r) => indexValue >= r.iLow && indexValue <= r.iHigh,
  );
  return range || ranges[0];
};

// ---------- Custom Tooltip ----------
interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; dataKey: string }>;
  label?: string;
}

const ChartTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border border-gray-100 bg-white px-4 py-3 shadow-lg">
      <p className="mb-2 text-xs font-semibold text-gray-400">{label}</p>
      {payload.map((entry, i) => (
        <div key={i} className="flex items-center gap-3">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{
              backgroundColor:
                entry.dataKey === 'indexValue' ? '#6366f1' : '#a5b4fc',
            }}
          />
          <span className="text-xs text-gray-500">
            {entry.dataKey === 'indexValue' ? 'Index' : 'Raw (µg/m³)'}
          </span>
          <span className="ml-auto text-xs font-bold text-gray-800">
            {typeof entry.value === 'number'
              ? entry.value.toFixed(1)
              : entry.value}
          </span>
        </div>
      ))}
    </div>
  );
};

// ---------- Gradient Defs for AreaChart ----------
const ChartGradientDefs = () => (
  <defs>
    <linearGradient id="indexGradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#6366f1" stopOpacity={0.35} />
      <stop offset="100%" stopColor="#6366f1" stopOpacity={0.02} />
    </linearGradient>
    <linearGradient id="rawGradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#a5b4fc" stopOpacity={0.25} />
      <stop offset="100%" stopColor="#a5b4fc" stopOpacity={0.01} />
    </linearGradient>
  </defs>
);

function AppComponent() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const AUTO_SLIDE_INTERVAL = 5000; // 5 seconds

  const {
    data: dashboardData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['dashboard', 'overview'],
    queryFn: async () => {
      const response = await dashboardService.getOverview();
      return response.data;
    },
    refetchInterval: 30000,
  });

  // Auto-slide effect
  useEffect(() => {
    if (!isAutoPlaying || !dashboardData?.devices?.length) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % dashboardData.devices.length);
    }, AUTO_SLIDE_INTERVAL);

    return () => clearInterval(interval);
  }, [isAutoPlaying, dashboardData?.devices?.length]);

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <LoadingState message="Loading dashboard..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center">
          <AlertTriangle className="mx-auto mb-2 h-12 w-12 text-red-500" />
          <p className="text-red-700">Failed to load dashboard data</p>
          <p className="mt-1 text-sm text-red-600">
            {(error as Error).message}
          </p>
        </div>
      </div>
    );
  }

  if (
    !dashboardData ||
    !dashboardData.devices ||
    dashboardData.devices.length === 0
  ) {
    return (
      <div className="flex h-full items-center justify-center">
        <EmptyState
          icon={HardDriveIcon}
          title="No devices yet"
          description="Get started by adding your first device to monitor and manage."
        ></EmptyState>
      </div>
    );
  }

  const { statistics, devices } = dashboardData;
  const slideData = devices[currentSlide];

  const currentStandard = slideData.device.indexStandard;
  const currentCategory = getCategoryFromIndex(
    slideData.finalIndex.indexValue,
    currentStandard.ranges,
  );

  const dominantPollutant = slideData.parameterReadings.find(
    (p) => p.parameterId === slideData.finalIndex.dominantPollutantId,
  );

  const pollutants = slideData.parameterReadings.filter(
    (p) => p.type === 'POLLUTANT' && p.isIndexable,
  );
  const environmentParams = slideData.parameterReadings.filter(
    (p) => p.type === 'ENVIRONMENT',
  );

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % devices.length);
    setIsAutoPlaying(false); // Pause auto-play when manually navigating
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + devices.length) % devices.length);
    setIsAutoPlaying(false); // Pause auto-play when manually navigating
  };

  const toggleAutoPlay = () => {
    setIsAutoPlaying((prev) => !prev);
  };

  // Format chart data — trendData is now always PM2.5
  const chartData = slideData.trendData.map((item) => ({
    time: new Date(item.timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    }),
    rawValue: parseFloat(item.rawValue.toFixed(2)),
    indexValue: item.indexValue,
  }));

  // Detect whether this device actually has a PM2.5 sensor
  const hasPM25 = slideData.sensors.some((s) => s.parameterCode === 'PM25');

  return (
    <div>
      <AppPageHeader
        title="Air Quality Monitoring Dashboard"
        description="Real-time monitoring across multiple index standards"
      />

      {/* System Stats */}
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="overflow-hidden border-blue-200 bg-gradient-to-br from-blue-50 to-blue-100 p-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-600">
                  Monitoring Devices
                </p>
                <p className="mt-2 text-3xl font-bold text-blue-900">
                  {statistics.totalDevices}
                </p>
                <p className="mt-1 text-xs text-blue-600">
                  {statistics.activeDevices} Active
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500">
                <Activity className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden border-indigo-200 bg-gradient-to-br from-indigo-50 to-indigo-100 p-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-indigo-600">
                  Active Sensors
                </p>
                <p className="mt-2 text-3xl font-bold text-indigo-900">
                  {statistics.totalSensors}
                </p>
                <p className="mt-1 text-xs text-indigo-600">
                  {pollutants.length} pollutant + {environmentParams.length}{' '}
                  environment
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-500">
                <Wifi className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden border-purple-200 bg-gradient-to-br from-purple-50 to-purple-100 p-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-600">
                  Index Standards
                </p>
                <p className="mt-2 text-3xl font-bold text-purple-900">
                  {statistics.statsByStandard.length}
                </p>
                <p className="mt-1 text-xs text-purple-600">
                  {statistics.statsByStandard
                    .map((s) => s.standardCode)
                    .join(', ')}
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-500">
                <Gauge className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden border-orange-200 bg-gradient-to-br from-orange-50 to-orange-100 p-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-600">
                  Alert Status
                </p>
                <p className="mt-2 text-3xl font-bold text-orange-900">
                  {statistics.unhealthyDevices}
                </p>
                <p className="mt-1 text-xs text-orange-600">
                  {statistics.unhealthyDevices > 0 ? (
                    <span className="flex items-center gap-1">
                      <AlertTriangle className="h-3 w-3" />
                      Unhealthy locations
                    </span>
                  ) : (
                    'All locations healthy'
                  )}
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-500">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Device View */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        <div className="lg:col-span-3">
          <Card className="relative flex h-full flex-col overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 opacity-60">
              <div className="animate-gradient-shift absolute inset-0 bg-gradient-to-br from-blue-100/50 via-indigo-100/50 to-purple-100/50" />
            </div>

            <CardHeader className="relative z-10 flex items-start justify-between">
              <div className="flex-1">
                <div className="mb-2 flex items-center gap-2">
                  <span className="rounded-md bg-white/80 px-2 py-1 text-xs font-medium text-gray-700">
                    {currentStandard.code}
                  </span>
                  <span className="text-xs text-gray-500">
                    {currentStandard.name}
                  </span>
                </div>
                <CardTitle>{slideData.device.name}</CardTitle>
                <CardDescription className="-mt-0.5 flex items-center gap-1">
                  <MapPinIcon className="size-4" /> {slideData.device.location}
                </CardDescription>
                <div className="mt-1 text-xs text-gray-500">
                  Last update:{' '}
                  {formatDate(
                    slideData.device.lastDataReceived,
                    'dd MMMM yyyy HH:mm',
                  )}{' '}
                  • {slideData.sensors.length} sensors
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={toggleAutoPlay}
                  className="rounded-lg border border-gray-200 bg-white/80 p-2 backdrop-blur-sm transition-all hover:bg-white hover:shadow-md"
                  title={isAutoPlaying ? 'Pause auto-play' : 'Resume auto-play'}
                >
                  {isAutoPlaying ? (
                    <Pause className="h-4 w-4 text-gray-600" />
                  ) : (
                    <Play className="h-4 w-4 text-gray-600" />
                  )}
                </button>
                <button
                  onClick={prevSlide}
                  className="rounded-lg border border-gray-200 bg-white/80 p-2 backdrop-blur-sm transition-all hover:bg-white hover:shadow-md"
                >
                  <ChevronLeft className="h-4 w-4 text-gray-600" />
                </button>
                <div className="flex gap-1.5">
                  {devices.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setCurrentSlide(idx);
                        setIsAutoPlaying(false);
                      }}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === currentSlide
                          ? 'w-6 bg-gray-900'
                          : 'w-1.5 bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={nextSlide}
                  className="rounded-lg border border-gray-200 bg-white/80 p-2 backdrop-blur-sm transition-all hover:bg-white hover:shadow-md"
                >
                  <ChevronRight className="h-4 w-4 text-gray-600" />
                </button>
              </div>
            </CardHeader>

            <CardContent className="relative z-10">
              <div className="mb-6 flex gap-3">
                {pollutants.map((param, idx) => {
                  const paramCategory = getCategoryFromIndex(
                    param.indexValue!,
                    currentStandard.ranges,
                  );
                  return (
                    <Card
                      size="sm"
                      key={param.code}
                      className="group relative flex-1 overflow-hidden border-white/40 bg-white/70 shadow-md backdrop-blur-sm transition-all hover:scale-101 hover:shadow-lg"
                      style={{ animationDelay: `${idx * 50}ms` }}
                    >
                      <div
                        className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        style={{
                          background: `linear-gradient(135deg, ${paramCategory.color}15, ${paramCategory.color}05)`,
                        }}
                      />
                      <CardHeader className="relative z-10">
                        <CardTitle className="text-base">
                          {param.name}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="relative z-10">
                        <div
                          className="text-xl font-bold transition-colors"
                          style={{ color: paramCategory.color }}
                        >
                          {param.indexValue}
                        </div>
                        <div className="text-xs text-gray-500">
                          {param.rawValue} {param.unit}
                        </div>
                        <div
                          className="mt-1 text-xs font-medium"
                          style={{ color: paramCategory.color }}
                        >
                          {paramCategory.category}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              <div className="flex gap-3">
                {environmentParams.map((param, idx) => (
                  <Card
                    size="sm"
                    key={param.code}
                    className="group relative flex-1 overflow-hidden border-white/60 bg-white/70 shadow-md backdrop-blur-md transition-all hover:scale-101 hover:shadow-lg"
                    style={{ animationDelay: `${idx * 50}ms` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 to-teal-50/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <CardHeader className="relative z-10">
                      <CardTitle className="text-base">{param.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="relative z-10">
                      <div className="text-lg font-medium text-gray-900">
                        {param.rawValue.toFixed(1)} {param.unit}
                      </div>
                      <div className="text-xs text-gray-500">Environmental</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>

            <style>{`
              @keyframes gradient-shift {
                0%, 100% {
                  transform: translate(0, 0) scale(1);
                  opacity: 0.3;
                }
                33% {
                  transform: translate(10%, -10%) scale(1.1);
                  opacity: 0.5;
                }
                66% {
                  transform: translate(-10%, 10%) scale(1.05);
                  opacity: 0.4;
                }
              }

              .animate-gradient-shift {
                animation: gradient-shift 15s ease-in-out infinite;
              }

              .category-card {
                background: linear-gradient(
                  160deg,
                  var(--light-color),
                  var(--mid-color),
                  var(--dark-color)
                );
                transition: 
                  --light-color 1s ease-in-out,
                  --mid-color 1s ease-in-out,
                  --dark-color 1s ease-in-out,
                  background 1s ease-in-out;
              }

              @property --light-color {
                syntax: '<color>';
                inherits: false;
                initial-value: #e0e7ff;
              }

              @property --mid-color {
                syntax: '<color>';
                inherits: false;
                initial-value: #c7d2fe;
              }

              @property --dark-color {
                syntax: '<color>';
                inherits: false;
                initial-value: #a5b4fc;
              }

              .category-text {
                color: var(--category-color);
                transition: color 1s ease-in-out;
              }
            `}</style>
          </Card>
        </div>

        <div>
          <Card
            className="category-card relative flex h-full flex-col overflow-hidden"
            style={
              {
                '--category-color': currentCategory.color,
                '--light-color': adjustColorBrightness(
                  currentCategory.color,
                  45,
                ),
                '--mid-color': adjustColorBrightness(currentCategory.color, 35),
                '--dark-color': adjustColorBrightness(
                  currentCategory.color,
                  20,
                ),
              } as React.CSSProperties
            }
          >
            <div className="absolute inset-0 bg-white/85" />

            <CardHeader className="relative z-10">
              <CardTitle className="text-base">Overall Air Quality</CardTitle>
              <CardDescription>{currentStandard.code} Standard</CardDescription>
            </CardHeader>

            <CardContent className="relative z-10 flex flex-col items-center gap-4">
              <LiquidGaugeProgress
                size={160}
                value={slideData.finalIndex.indexValue}
                color={currentCategory.color}
                maxValue={currentStandard.maxValue}
              />

              <div className="mt-1 text-center">
                <div className="category-text text-sm font-semibold">
                  {currentCategory.category}
                </div>
              </div>

              {dominantPollutant && (
                <div className="w-full rounded-xl border border-white/30 bg-white/40 p-4 text-center shadow-md backdrop-blur-lg">
                  <div className="text-xs font-medium text-gray-700/80">
                    Dominant Pollutant
                  </div>
                  <div className="mt-1 text-lg font-semibold text-gray-900">
                    {dominantPollutant.name}
                  </div>
                  <div className="text-sm text-gray-700">
                    {dominantPollutant.rawValue} {dominantPollutant.unit}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Trend & Standards */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card className="overflow-hidden">
            {/* Header row: title + legend side-by-side */}
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>PM2.5 Trend</CardTitle>
                  <CardDescription className="mt-0.5">
                    {hasPM25
                      ? `Last 24 hours — ${slideData.device.name}`
                      : `No PM2.5 sensor — ${slideData.device.name}`}
                  </CardDescription>
                </div>

                {/* Legend pills */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="inline-block h-3 w-3 rounded-full bg-indigo-500" />
                    <span className="text-xs text-gray-500">Index Value</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="inline-block h-3 w-3 rounded-full bg-indigo-300" />
                    <span className="text-xs text-gray-500">Raw (µg/m³)</span>
                  </div>
                </div>
              </div>
            </CardHeader>

            <CardContent className="pt-2">
              {/* Empty state when the device has no PM2.5 sensor */}
              {!hasPM25 || chartData.length === 0 ? (
                <div className="flex h-64 flex-col items-center justify-center rounded-xl bg-gray-50">
                  <TrendingUp className="mb-2 h-8 w-8 text-gray-300" />
                  <p className="text-sm text-gray-400">
                    {!hasPM25
                      ? 'This device does not have a PM2.5 sensor'
                      : 'No trend data available yet'}
                  </p>
                </div>
              ) : (
                <ResponsiveContainer width="100%" height={280}>
                  <AreaChart
                    data={chartData}
                    margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
                  >
                    <ChartGradientDefs />
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#F0F0F0"
                      vertical={false}
                    />

                    {/* Unhealthy threshold reference line at index 100 */}
                    <ReferenceLine
                      yAxisId="left"
                      y={100}
                      stroke="#F87171"
                      strokeDasharray="4 4"
                      strokeWidth={1.5}
                      label={{
                        value: 'Unhealthy',
                        position: 'right',
                        fill: '#F87171',
                        fontSize: 10,
                      }}
                    />

                    <XAxis
                      dataKey="time"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#9CA3AF', fontSize: 11 }}
                      interval="preserveStartEnd"
                    />
                    <YAxis
                      yAxisId="left"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#9CA3AF', fontSize: 11 }}
                      domain={[0, 'auto']}
                    />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#9CA3AF', fontSize: 11 }}
                      domain={[0, 'auto']}
                    />

                    <Tooltip
                      content={<ChartTooltip />}
                      cursor={{ stroke: '#E5E7EB', strokeWidth: 1 }}
                    />

                    {/* Index Value — solid indigo area */}
                    <Area
                      yAxisId="left"
                      type="monotone"
                      dataKey="indexValue"
                      stroke="#6366f1"
                      strokeWidth={2.5}
                      fill="url(#indexGradient)"
                      dot={false}
                      activeDot={{
                        r: 5,
                        fill: '#6366f1',
                        stroke: '#fff',
                        strokeWidth: 2,
                      }}
                    />

                    {/* Raw Value — lighter indigo area */}
                    <Area
                      yAxisId="right"
                      type="monotone"
                      dataKey="rawValue"
                      stroke="#a5b4fc"
                      strokeWidth={1.5}
                      fill="url(#rawGradient)"
                      dot={false}
                      activeDot={{
                        r: 4,
                        fill: '#a5b4fc',
                        stroke: '#fff',
                        strokeWidth: 2,
                      }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Devices by Standard</CardTitle>
              <CardDescription>
                Distribution across index standards
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {statistics.statsByStandard.map((stat) => (
                  <div
                    key={stat.standardCode}
                    className="rounded-lg border border-gray-200 bg-gray-50 p-4"
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-gray-900">
                          {stat.standardCode}
                        </div>
                        <div className="text-xs text-gray-500">
                          {stat.standardName}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-gray-900">
                          {stat.deviceCount}
                        </div>
                        <div className="text-xs text-gray-500">devices</div>
                      </div>
                    </div>
                    <div className="mt-3 space-y-2">
                      <div className="text-xs font-medium text-gray-700">
                        Avg Index:{' '}
                        <span className="text-gray-900">{stat.avgIndex}</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {stat.categoryDistribution.map((cat) => (
                          <span
                            key={cat.category}
                            className="rounded px-2 py-1 text-xs font-medium text-white"
                            style={{
                              backgroundColor: cat.color,
                              color: getReadableTextColor(cat.color),
                            }}
                          >
                            {cat.category}: {cat.count}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

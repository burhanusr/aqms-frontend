import { IndexStandard } from './aq-index.types';

export interface Device {
  id: number;
  code: string;
  name: string;
  location: string;
  isActive: boolean;
  indexStandard: IndexStandard;
  sensorCount: number;
  updatedAt: Date;
}

export interface Sensor {
  id: number;
  code: string;
  name: string;
  unit: string;
  averagingTime: string | null;
}

export interface DeviceDetail extends Omit<Device, 'sensorCount'> {
  sensors: Sensor[];
  lastMeasurementAt: string | null;
  createdAt: Date;
}

export interface CreateDeviceRequest {
  code: string;
  name: string;
  location: string;
  isActive: boolean;
  indexId: string;
  parameterIds: number[];
}

export interface UpdateDeviceRequest {
  name?: string;
  location?: string;
  isActive?: boolean;
  indexId?: string;
  parameterIds?: number[];
}

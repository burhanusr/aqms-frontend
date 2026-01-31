import { apiClient } from '@/lib/api';
import { ApiResponse } from '@/types/api.types';
import {
  DashboardOverviewResponse,
  DashboardStatistics,
  DeviceDetailResponse,
  DeviceSlideData,
  StandardStatistics,
  TodayMeasurementsResponse,
  TrendDataPoint,
  UnhealthyDevicesResponse,
} from '@/types/dashboard.types';

// Dashboard Types (matching backend responses)

export class DashboardService {
  private readonly endpoint = '/dashboard';

  /**
   * Get complete dashboard overview with statistics and all devices
   * @param includeInactive - Include inactive devices
   */
  async getOverview(
    includeInactive?: boolean,
  ): Promise<ApiResponse<DashboardOverviewResponse>> {
    const params: Record<string, any> = {};
    if (includeInactive !== undefined) {
      params.includeInactive = includeInactive;
    }

    return await apiClient.get<ApiResponse<DashboardOverviewResponse>>(
      `${this.endpoint}/overview`,
      { params },
    );
  }

  /**
   * Get all devices with their latest data
   * @param includeInactive - Include inactive devices
   */
  async getDevices(
    includeInactive?: boolean,
  ): Promise<ApiResponse<DeviceSlideData[]>> {
    const params: Record<string, any> = {};
    if (includeInactive !== undefined) {
      params.includeInactive = includeInactive;
    }

    return await apiClient.get<ApiResponse<DeviceSlideData[]>>(
      `${this.endpoint}/devices`,
      { params },
    );
  }

  /**
   * Get detailed information for a specific device
   * @param deviceId - Device ID
   */
  async getDeviceDetail(
    deviceId: number,
  ): Promise<ApiResponse<DeviceDetailResponse>> {
    return await apiClient.get<ApiResponse<DeviceDetailResponse>>(
      `${this.endpoint}/devices/${deviceId}`,
    );
  }

  /**
   * Get trend data for a specific device
   * @param deviceId - Device ID
   * @param hours - Number of hours to look back (default: 24, max: 168)
   * @param parameterId - Specific parameter ID (optional, defaults to dominant pollutant)
   */
  async getDeviceTrend(
    deviceId: number,
    hours?: number,
    parameterId?: number,
  ): Promise<ApiResponse<TrendDataPoint[]>> {
    const params: Record<string, any> = {};
    if (hours !== undefined) params.hours = hours;
    if (parameterId !== undefined) params.parameterId = parameterId;

    return await apiClient.get<ApiResponse<TrendDataPoint[]>>(
      `${this.endpoint}/devices/${deviceId}/trend`,
      { params },
    );
  }

  /**
   * Get dashboard statistics only (without device data)
   * @param includeInactive - Include inactive devices in statistics
   */
  async getStatistics(
    includeInactive?: boolean,
  ): Promise<ApiResponse<DashboardStatistics>> {
    const params: Record<string, any> = {};
    if (includeInactive !== undefined) {
      params.includeInactive = includeInactive;
    }

    return await apiClient.get<ApiResponse<DashboardStatistics>>(
      `${this.endpoint}/statistics`,
      { params },
    );
  }

  /**
   * Get statistics for a specific air quality index standard
   * @param standardCode - Standard code (e.g., 'ISPU', 'AQI_US')
   */
  async getStandardStatistics(
    standardCode: string,
  ): Promise<ApiResponse<StandardStatistics>> {
    return await apiClient.get<ApiResponse<StandardStatistics>>(
      `${this.endpoint}/standards/${standardCode}/statistics`,
    );
  }

  /**
   * Get count of measurements recorded today
   */
  async getTodayMeasurements(): Promise<
    ApiResponse<TodayMeasurementsResponse>
  > {
    return await apiClient.get<ApiResponse<TodayMeasurementsResponse>>(
      `${this.endpoint}/measurements/today`,
    );
  }

  /**
   * Get count of devices with unhealthy air quality (index > 100)
   * @param includeInactive - Include inactive devices
   */
  async getUnhealthyDevices(
    includeInactive?: boolean,
  ): Promise<ApiResponse<UnhealthyDevicesResponse>> {
    const params: Record<string, any> = {};
    if (includeInactive !== undefined) {
      params.includeInactive = includeInactive;
    }

    return await apiClient.get<ApiResponse<UnhealthyDevicesResponse>>(
      `${this.endpoint}/alerts/unhealthy`,
      { params },
    );
  }
}

export const dashboardService = new DashboardService();

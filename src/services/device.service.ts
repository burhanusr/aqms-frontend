import { apiClient } from '@/lib/api';
import { ApiResponse, PaginatedResponse } from '@/types/api.types';
import {
  Device,
  CreateDeviceRequest,
  UpdateDeviceRequest,
  DeviceDetail,
} from '@/types/device.types';

export class DeviceService {
  private readonly endpoint = '/devices';

  async getAll(params: {
    page?: number;
    limit?: number;
    search?: string;
  }): Promise<PaginatedResponse<Device[]>> {
    const filteredParams: Record<string, any> = {};

    if (params.page !== undefined) filteredParams.page = params.page;
    if (params.limit !== undefined) filteredParams.limit = params.limit;
    if (params.search) filteredParams.search = params.search;

    // Make the API call with only the filtered params
    return await apiClient.get<PaginatedResponse<Device[]>>(this.endpoint, {
      params: filteredParams,
    });
  }

  async getById(id: number): Promise<ApiResponse<DeviceDetail>> {
    return await apiClient.get<ApiResponse<DeviceDetail>>(
      `${this.endpoint}/${id}`,
    );
  }

  async create(
    device: CreateDeviceRequest,
  ): Promise<ApiResponse<DeviceDetail>> {
    return await apiClient.post<ApiResponse<DeviceDetail>>(
      this.endpoint,
      device,
    );
  }

  async update(
    id: number,
    device: UpdateDeviceRequest,
  ): Promise<ApiResponse<Device>> {
    return await apiClient.put<ApiResponse<Device>>(
      `${this.endpoint}/${id}`,
      device,
    );
  }

  async delete(id: number): Promise<void> {
    return await apiClient.delete<void>(`${this.endpoint}/${id}`);
  }

  async toggleActive(
    id: number,
    isActive: boolean,
  ): Promise<ApiResponse<Device>> {
    return this.update(id, { isActive });
  }
}

export const deviceService = new DeviceService();

import { apiClient } from '@/lib/api';
import { ApiResponse, PaginatedResponse } from '@/types/api.types';
import {
  CreateParameterDTO,
  Parameter,
  ParameterDetail,
  UpdateParameterDTO,
} from '@/types/parameter.types';

export class ParameterService {
  private readonly endpoint = '/parameters';

  async getAll(
    params: {
      page?: number;
      limit?: number;
      search?: string;
      index?: string; // Add index parameter
    } = {},
  ): Promise<PaginatedResponse<Parameter[]>> {
    const filteredParams: Record<string, any> = {};

    if (params.page !== undefined) filteredParams.page = params.page;
    if (params.limit !== undefined) filteredParams.limit = params.limit;
    if (params.search) filteredParams.search = params.search;
    if (params.index) filteredParams.index = params.index; // Add index to filtered params

    return await apiClient.get<PaginatedResponse<Parameter[]>>(
      `${this.endpoint}/all`,
      {
        params: filteredParams,
      },
    );
  }

  async getAllPollutants(
    params: {
      page?: number;
      limit?: number;
      search?: string;
    } = {},
  ): Promise<PaginatedResponse<Parameter[]>> {
    const filteredParams: Record<string, any> = {};

    if (params.page !== undefined) filteredParams.page = params.page;
    if (params.limit !== undefined) filteredParams.limit = params.limit;
    if (params.search) filteredParams.search = params.search;

    return await apiClient.get<PaginatedResponse<Parameter[]>>(
      `${this.endpoint}/pollutants`,
      {
        params: filteredParams,
      },
    );
  }

  async getAllEnvironments(
    params: {
      page?: number;
      limit?: number;
      search?: string;
    } = {},
  ): Promise<PaginatedResponse<Parameter[]>> {
    const filteredParams: Record<string, any> = {};

    if (params.page !== undefined) filteredParams.page = params.page;
    if (params.limit !== undefined) filteredParams.limit = params.limit;
    if (params.search) filteredParams.search = params.search;

    return await apiClient.get<PaginatedResponse<Parameter[]>>(
      `${this.endpoint}/environments`,
      {
        params: filteredParams,
      },
    );
  }

  async getById(id: number): Promise<ApiResponse<ParameterDetail>> {
    return await apiClient.get<ApiResponse<ParameterDetail>>(
      `${this.endpoint}/${id}`,
    );
  }

  async create(parameter: CreateParameterDTO): Promise<ApiResponse<Parameter>> {
    return await apiClient.post<ApiResponse<Parameter>>(
      this.endpoint,
      parameter,
    );
  }

  async update(
    id: number,
    parameter: UpdateParameterDTO,
  ): Promise<ApiResponse<Parameter>> {
    return await apiClient.put<ApiResponse<Parameter>>(
      `${this.endpoint}/${id}`,
      parameter,
    );
  }

  async delete(id: number): Promise<void> {
    return await apiClient.delete<void>(`${this.endpoint}/${id}`);
  }
}

export const parameterService = new ParameterService();

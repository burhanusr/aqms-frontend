import { apiClient } from '@/lib/api';
import { ApiResponse } from '@/types/api.types';
import { IndexStandard, IndexStandardDetail } from '@/types/aq-index.types';

export class AirQualityIndexService {
  private readonly endpoint = '/air-quality-index';

  async getAll() {
    return await apiClient.get<ApiResponse<IndexStandard[]>>(this.endpoint);
  }

  async getById(id: string): Promise<ApiResponse<IndexStandardDetail>> {
    return await apiClient.get<ApiResponse<IndexStandardDetail>>(
      `${this.endpoint}/${id}`,
    );
  }
}

export const airQualityIndexService = new AirQualityIndexService();

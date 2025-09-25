import { API_CONFIG, ApiResponse, CreateMahasiswaRequest } from './config';

class ApiClient {
  private baseUrl: string;
  private timeout: number;

  constructor() {
    this.baseUrl = API_CONFIG.BASE_URL;
    this.timeout = API_CONFIG.TIMEOUT;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        return {
          error: errorData.message || `HTTP ${response.status}: ${response.statusText}`,
        };
      }

      const data = await response.json();
      return { data };
    } catch (error) {
      clearTimeout(timeoutId);
      
      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          return { error: 'Request timeout' };
        }
        return { error: error.message };
      }
      
      return { error: 'Unknown error occurred' };
    }
  }

  // Health check
  async healthCheck(): Promise<ApiResponse<{ status: string; message: string }>> {
    return this.request(API_CONFIG.ENDPOINTS.HEALTH);
  }

  // Mahasiswa endpoints
  async getMahasiswa(): Promise<ApiResponse<any[]>> {
    return this.request(API_CONFIG.ENDPOINTS.MAHASISWA);
  }

  async getMahasiswaById(id: string): Promise<ApiResponse<any>> {
    return this.request(`${API_CONFIG.ENDPOINTS.MAHASISWA}/${id}`);
  }

  async getMahasiswaByNim(nim: string): Promise<ApiResponse<any>> {
    return this.request(`${API_CONFIG.ENDPOINTS.MAHASISWA}/nim/${nim}`);
  }

  async createMahasiswa(data: CreateMahasiswaRequest): Promise<ApiResponse<any>> {
    return this.request(API_CONFIG.ENDPOINTS.MAHASISWA, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateMahasiswa(id: string, data: any): Promise<ApiResponse<any>> {
    return this.request(`${API_CONFIG.ENDPOINTS.MAHASISWA}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteMahasiswa(id: string): Promise<ApiResponse<any>> {
    return this.request(`${API_CONFIG.ENDPOINTS.MAHASISWA}/${id}`, {
      method: 'DELETE',
    });
  }

  // Mata Kuliah endpoints
  async getMataKuliah(): Promise<ApiResponse<any[]>> {
    return this.request(API_CONFIG.ENDPOINTS.MATA_KULIAH);
  }

  async getMataKuliahById(id: string): Promise<ApiResponse<any>> {
    return this.request(`${API_CONFIG.ENDPOINTS.MATA_KULIAH}/${id}`);
  }

  async getMataKuliahByKode(kode: string): Promise<ApiResponse<any>> {
    return this.request(`${API_CONFIG.ENDPOINTS.MATA_KULIAH}/kode/${kode}`);
  }

  async createMataKuliah(data: any): Promise<ApiResponse<any>> {
    return this.request(API_CONFIG.ENDPOINTS.MATA_KULIAH, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateMataKuliah(id: string, data: any): Promise<ApiResponse<any>> {
    return this.request(`${API_CONFIG.ENDPOINTS.MATA_KULIAH}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteMataKuliah(id: string): Promise<ApiResponse<any>> {
    return this.request(`${API_CONFIG.ENDPOINTS.MATA_KULIAH}/${id}`, {
      method: 'DELETE',
    });
  }
}

export const apiClient = new ApiClient();

// src/services/api.ts
import axios from 'axios';
import { 
  WO, 
  CreateWORequest, 
  UpdateWORequest, 
  AddCommentRequest, 
  PaginatedResponse, 
  FilterParams,
  Stats 
} from '../types/wo.types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to: ${config.url}`);
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log('Response received:', response.status);
    return response;
  },
  (error) => {
    console.error('Response error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export class WOApi {
  // Create new WO
  static async createWO(data: CreateWORequest): Promise<WO> {
    const response = await api.post<WO>('/wo', data);
    return response.data;
  }

  // Get all WOs with pagination and filters
  static async getWOs(params: FilterParams): Promise<PaginatedResponse<WO>> {
    const response = await api.get<PaginatedResponse<WO>>('/wo', { params });
    return response.data;
  }

  // Get single WO by ID
  static async getWO(id: string): Promise<WO> {
    const response = await api.get<WO>(`/wo/${id}`);
    return response.data;
  }

  // Update WO
  static async updateWO(id: string, data: UpdateWORequest): Promise<WO> {
    const response = await api.patch<WO>(`/wo/${id}`, data);
    return response.data;
  }

  // Delete WO
  static async deleteWO(id: string): Promise<void> {
    await api.delete(`/wo/${id}`);
  }

  // Add comment to WO
  static async addComment(id: string, data: AddCommentRequest): Promise<WO> {
    const response = await api.post<WO>(`/wo/${id}/comments`, data);
    return response.data;
  }

  // Get stats
  static async getStats(): Promise<Stats> {
    const response = await api.get<Stats>('/wo/stats');
    return response.data;
  }
}

export default api;
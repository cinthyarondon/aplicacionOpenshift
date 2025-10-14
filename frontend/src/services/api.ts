// src/services/api.ts
import axios from 'axios';
import { extractErrorMessage } from '../utils/errorUtils';
import { 
  WO, 
  CreateWORequest, 
  UpdateWORequest, 
  AddCommentRequest, 
  PaginatedResponse, 
  FilterParams,
  Stats,
  Approver
} from '../types/wo.types';
import keycloak from '../keycloak';

// Configuración de API URL usando variable de entorno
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
    
    // Debug: Check Keycloak status
    console.log('🔐 Keycloak authenticated:', keycloak.authenticated);
    console.log('🔐 Keycloak token exists:', !!keycloak.token);
    console.log('🔐 Keycloak tokenParsed exists:', !!keycloak.tokenParsed);
    
    // Add Keycloak token if authenticated
    if (keycloak.authenticated && keycloak.token) {
      config.headers.Authorization = `Bearer ${keycloak.token}`;
      
      // Also add user info headers from Keycloak token data
      if (keycloak.tokenParsed) {
        const userId = keycloak.tokenParsed.sub || keycloak.tokenParsed.preferred_username;
        const userEmail = keycloak.tokenParsed.email;
        const userName = keycloak.tokenParsed.name || keycloak.tokenParsed.given_name || keycloak.tokenParsed.preferred_username;
        const username = keycloak.tokenParsed.preferred_username;
        
        config.headers['X-User-Id'] = userId;
        config.headers['X-User-Email'] = userEmail;
        config.headers['X-User-Name'] = userName;
        config.headers['X-User-Username'] = username;
        
        console.log('✅ Using Keycloak user data:');
        console.log('   X-User-Id:', userId);
        console.log('   X-User-Email:', userEmail);
        console.log('   X-User-Name:', userName);
        console.log('   X-User-Username:', username);
      }
    } else {
      // TEMPORAL: Si no hay Keycloak, usar usuario por defecto para testing
      // TODO: Remover esto cuando Keycloak esté funcionando completamente
      console.log('❌ No Keycloak auth, using default user for testing');
      const defaultUserId = 'usuario.sistema';
      const defaultEmail = 'usuario@empresa.com';
      const defaultName = 'Usuario del Sistema';
      const defaultUsername = 'usuario.sistema';
      
      config.headers['X-User-Id'] = defaultUserId;
      config.headers['X-User-Email'] = defaultEmail;
      config.headers['X-User-Name'] = defaultName;
      config.headers['X-User-Username'] = defaultUsername;
      
      console.log('🔧 Using default user data:');
      console.log('   X-User-Id:', defaultUserId);
      console.log('   X-User-Email:', defaultEmail);
      console.log('   X-User-Name:', defaultName);
      console.log('   X-User-Username:', defaultUsername);
    }
    
    // Debug: Show all headers being sent
    console.log('📤 Final headers being sent:', {
      'X-User-Id': config.headers['X-User-Id'],
      'X-User-Email': config.headers['X-User-Email'],
      'X-User-Name': config.headers['X-User-Name'],
      'X-User-Username': config.headers['X-User-Username'],
      'Authorization': config.headers.Authorization ? 'Bearer [TOKEN]' : 'Not set'
    });
    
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
    console.log('Raw error object:', error);
    console.log('Error response data:', error.response?.data);
    
    const errorMessage = extractErrorMessage(error);
    console.error('Extracted error message:', errorMessage);
    console.error('Full error:', error);
    
    // Agregar el mensaje extraído al error para facilitar su uso
    error.userMessage = errorMessage;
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

  // Edit comment in WO
  static async editComment(woId: string, commentId: number, text: string): Promise<WO> {
    const response = await api.patch<WO>(`/wo/${woId}/comments/${commentId}`, { text });
    return response.data;
  }

  // Get stats
  static async getStats(): Promise<Stats> {
    const response = await api.get<Stats>('/wo/stats');
    return response.data;
  }

  // Get approvers
  static async getApprovers(): Promise<Approver[]> {
    const response = await api.get<Approver[]>('/approvers');
    return response.data;
  }
}

export default api;
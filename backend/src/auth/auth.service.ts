import { Injectable } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';

export interface KeycloakUser {
  sub: string; // User ID
  email?: string;
  preferred_username?: string;
  given_name?: string;
  family_name?: string;
  name?: string;
  realm_access?: {
    roles?: string[];
  };
  resource_access?: {
    [key: string]: {
      roles?: string[];
    };
  };
}

@Injectable()
export class AuthService {

  extractUserFromRequest(req: any): any {
    const forwarded = req.headers['x-forwarded-for'];
    const ip = forwarded ? forwarded.split(',')[0] : req.connection?.remoteAddress;

    // Debug: Log all headers to see what's coming from frontend
    console.log('=== HEADERS DEBUG ===');
    console.log('x-user-id:', req.headers['x-user-id']);
    console.log('x-user-email:', req.headers['x-user-email']);
    console.log('x-user-name:', req.headers['x-user-name']);
    console.log('authorization:', req.headers.authorization ? 'Present' : 'Not present');
    console.log('user-agent:', req.headers['user-agent']);
    console.log('==================');

    // First priority: Try custom headers (sent from frontend)
    if (req.headers['x-user-id'] && req.headers['x-user-id'] !== 'anonymous') {
      return {
        id: req.headers['x-user-id'],
        email: req.headers['x-user-email'] || null,
        username: req.headers['x-user-username'] || null,
        name: req.headers['x-user-name'] || req.headers['x-user-username'] || 'Usuario',
        ip,
        userAgent: req.headers['user-agent'],
        roles: [],
      };
    }

    // Second priority: Try to extract from Authorization header (JWT token)
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7);
      try {
        // Decode without verification for development
        const decoded = jwt.decode(token) as KeycloakUser;
        if (decoded && decoded.sub) {
          return {
            id: decoded.sub,
            email: decoded.email,
            username: decoded.preferred_username,
            name: decoded.name || decoded.given_name || decoded.preferred_username || 'Usuario Keycloak',
            ip,
            userAgent: req.headers['user-agent'],
            roles: decoded.realm_access?.roles || [],
          };
        }
      } catch (error) {
        console.warn('Failed to decode JWT token:', error.message);
      }
    }

    // Fallback: Anonymous user
    return {
      id: 'anonymous',
      email: null,
      username: null,
      name: 'Usuario Anónimo',
      ip,
      userAgent: req.headers['user-agent'],
      roles: [],
    };
  }
}
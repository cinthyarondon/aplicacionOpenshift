import React from 'react';
import { ReactKeycloakProvider } from '@react-keycloak/web';
import keycloak from '../keycloak';

interface AuthProviderProps {
  children: React.ReactNode;
}

const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const initOptions = {
    onLoad: 'login-required',
    checkLoginIframe: false,
    redirectUri: window.location.origin + '/',
    postLogoutRedirectUri: window.location.origin + '/',
  };

  const handleOnEvent = (event: string, error?: any) => {
    console.log('Keycloak event:', event);
    if (error) {
      console.error('Keycloak error:', error);
    }
  };

  const handleOnTokens = (tokens: any) => {
    console.log('Keycloak tokens received:', tokens);
  };

  const handleOnReady = (authenticated: boolean) => {
    console.log('Keycloak ready, authenticated:', authenticated);
    console.log('Current URL:', window.location.href);
    console.log('Redirect URI being used:', window.location.origin);
  };

  return (
    <ReactKeycloakProvider
      authClient={keycloak}
      initOptions={initOptions}
      onEvent={handleOnEvent}
      onTokens={handleOnTokens}
      onReady={handleOnReady}
      LoadingComponent={<LoadingScreen />}
    >
      {children}
    </ReactKeycloakProvider>
  );
};

const LoadingScreen: React.FC = () => (
  <div className="loading-screen">
    <div className="container">
      <div className="header">
        <h1>Control de cambios</h1>
        <p>Autenticando...</p>
      </div>
      <div className="loading">
        <p>Cargando autenticación...</p>
      </div>
    </div>
  </div>
);

export default AuthProvider;
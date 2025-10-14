import React from 'react';

interface ErrorAlertProps {
  error: string | null;
  onClose?: () => void;
  className?: string;
}

const ErrorAlert: React.FC<ErrorAlertProps> = ({ error, onClose, className = '' }) => {
  if (!error) return null;

  return (
    <div className={`error-alert ${className}`}>
      <div className="error-content">
        <div className="error-icon">
          <svg className="error-svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div className="error-message">
          <h3>Error</h3>
          <p>{error}</p>
        </div>
        {onClose && (
          <button 
            className="error-close-btn" 
            onClick={onClose}
            type="button"
          >
            <svg className="close-svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorAlert;
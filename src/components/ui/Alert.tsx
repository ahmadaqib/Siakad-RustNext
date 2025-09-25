import { ReactNode } from 'react';

interface AlertProps {
  children: ReactNode;
  type?: 'success' | 'error' | 'warning' | 'info';
  className?: string;
  title?: string;
  onClose?: () => void;
}

export default function Alert({ 
  children, 
  type = 'info', 
  className = '', 
  title,
  onClose 
}: AlertProps) {
  const typeClasses = {
    success: 'bg-green-50 border-green-200 text-green-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    warning: 'bg-amber-50 border-amber-200 text-amber-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
  };

  const iconClasses = {
    success: 'text-green-600',
    error: 'text-red-600',
    warning: 'text-amber-600',
    info: 'text-blue-600',
  };

  const icons = {
    success: 'check_circle',
    error: 'error',
    warning: 'warning',
    info: 'info',
  };

  return (
    <div className={`rounded-xl border p-4 ${typeClasses[type]} ${className}`}>
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <span className={`material-icons text-lg ${iconClasses[type]}`}>
            {icons[type]}
          </span>
        </div>
        <div className="ml-3 flex-1">
          {title && (
            <h4 className="text-sm font-semibold mb-1">{title}</h4>
          )}
          <div className="text-sm font-medium">
            {children}
          </div>
        </div>
        {onClose && (
          <div className="ml-3 flex-shrink-0">
            <button
              onClick={onClose}
              className={`inline-flex rounded-md p-1.5 ${iconClasses[type]} hover:bg-opacity-20 transition-colors`}
            >
              <span className="material-icons text-sm">close</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

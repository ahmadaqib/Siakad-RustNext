import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  icon?: string;
  headerAction?: ReactNode;
}

export default function Card({ 
  children, 
  className = '', 
  title, 
  subtitle, 
  icon,
  headerAction 
}: CardProps) {
  return (
    <div className={`bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-slate-200/60 hover:shadow-md transition-all duration-200 ${className}`}>
      {(title || subtitle || icon || headerAction) && (
        <div className="px-6 py-5 border-b border-slate-200/60">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-3">
              {icon && (
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="material-icons text-blue-600 text-lg">{icon}</span>
                </div>
              )}
              <div className="flex-1 min-w-0">
                {title && (
                  <h3 className="text-lg font-semibold text-slate-900 tracking-tight">{title}</h3>
                )}
                {subtitle && (
                  <p className="mt-1 text-sm text-slate-600 font-medium">{subtitle}</p>
                )}
              </div>
            </div>
            {headerAction && (
              <div className="flex-shrink-0">
                {headerAction}
              </div>
            )}
          </div>
        </div>
      )}
      <div className="px-6 py-5">
        {children}
      </div>
    </div>
  );
}

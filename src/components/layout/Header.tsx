'use client';

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export default function Header({ title, subtitle }: HeaderProps) {
  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-slate-200/60 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
              <span className="material-icons text-white text-xl">school</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{title}</h1>
              {subtitle && (
                <p className="mt-1 text-sm text-slate-600 font-medium">{subtitle}</p>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-3 px-4 py-2 bg-green-50 rounded-full border border-green-200">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-green-700">API Connected</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-500">
              <span className="material-icons text-lg">notifications</span>
              <span className="material-icons text-lg">account_circle</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

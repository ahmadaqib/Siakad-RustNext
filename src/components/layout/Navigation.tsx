'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navigation = [
  { 
    name: 'Dashboard', 
    href: '/', 
    icon: 'dashboard',
    description: 'Overview sistem'
  },
  { 
    name: 'Mahasiswa', 
    href: '/mahasiswa', 
    icon: 'people',
    description: 'Kelola data mahasiswa'
  },
  { 
    name: 'Mata Kuliah', 
    href: '/mata-kuliah', 
    icon: 'menu_book',
    description: 'Kelola mata kuliah'
  },
  { 
    name: 'Health Check', 
    href: '/health', 
    icon: 'health_and_safety',
    description: 'Status API server'
  },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="bg-white/60 backdrop-blur-md border-r border-slate-200/60 h-full">
      <div className="p-6">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <span className="material-icons text-white text-sm">api</span>
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">SIAKAD</h2>
              <p className="text-xs text-slate-500">API Testing</p>
            </div>
          </div>
        </div>
        
        <div className="space-y-2">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`group flex items-start px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-sm'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 hover:shadow-sm'
                }`}
              >
                <span className={`material-icons mr-3 text-lg transition-colors ${
                  isActive ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'
                }`}>
                  {item.icon}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="font-medium">{item.name}</div>
                  <div className={`text-xs mt-0.5 ${
                    isActive ? 'text-blue-500' : 'text-slate-400 group-hover:text-slate-500'
                  }`}>
                    {item.description}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
        
        <div className="mt-8 pt-6 border-t border-slate-200">
          <div className="flex items-center space-x-3 px-4 py-3 bg-slate-50 rounded-xl">
            <div className="w-8 h-8 bg-slate-200 rounded-lg flex items-center justify-center">
              <span className="material-icons text-slate-600 text-sm">settings</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-slate-700">Settings</div>
              <div className="text-xs text-slate-500">Konfigurasi sistem</div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

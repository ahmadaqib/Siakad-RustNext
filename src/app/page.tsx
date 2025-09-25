import Layout from '@/components/layout/Layout';
import HealthTest from '@/components/testing/HealthTest';
import Card from '@/components/ui/Card';
import Link from 'next/link';

export default function HomePage() {
  return (
    <Layout title="Dashboard" subtitle="SIAKAD API Testing Dashboard">
      <div className="space-y-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/mahasiswa" className="group">
            <Card className="group-hover:shadow-lg transition-all duration-200 cursor-pointer">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                  <span className="material-icons text-blue-600 text-2xl">people</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">Mahasiswa</h3>
                  <p className="text-sm text-slate-600">Test CRUD operations untuk data mahasiswa</p>
                </div>
                <span className="material-icons text-slate-400 group-hover:text-blue-500 transition-colors">arrow_forward</span>
              </div>
            </Card>
          </Link>

          <Link href="/mata-kuliah" className="group">
            <Card className="group-hover:shadow-lg transition-all duration-200 cursor-pointer">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center group-hover:bg-green-200 transition-colors">
                  <span className="material-icons text-green-600 text-2xl">menu_book</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-slate-900 group-hover:text-green-600 transition-colors">Mata Kuliah</h3>
                  <p className="text-sm text-slate-600">Test CRUD operations untuk mata kuliah</p>
                </div>
                <span className="material-icons text-slate-400 group-hover:text-green-500 transition-colors">arrow_forward</span>
              </div>
            </Card>
          </Link>

          <Link href="/health" className="group">
            <Card className="group-hover:shadow-lg transition-all duration-200 cursor-pointer">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center group-hover:bg-red-200 transition-colors">
                  <span className="material-icons text-red-600 text-2xl">health_and_safety</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-slate-900 group-hover:text-red-600 transition-colors">Health Check</h3>
                  <p className="text-sm text-slate-600">Test koneksi API server</p>
                </div>
                <span className="material-icons text-slate-400 group-hover:text-red-500 transition-colors">arrow_forward</span>
              </div>
            </Card>
          </Link>
        </div>

        {/* Quick Health Check */}
        <HealthTest />
      </div>
    </Layout>
  );
}
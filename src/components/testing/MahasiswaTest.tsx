'use client';

import { useState } from 'react';
import { apiClient, Mahasiswa, CreateMahasiswaRequest } from '@/lib/api';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Alert from '@/components/ui/Alert';

export default function MahasiswaTest() {
  const [mahasiswa, setMahasiswa] = useState<Mahasiswa[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [formData, setFormData] = useState<CreateMahasiswaRequest>({
    nim: '',
    nama: '',
    angkatan: new Date().getFullYear(),
    prodi_id: '',
    email: '',
    telepon: '',
  });

  const handleGetAll = async () => {
    setLoading(true);
    setError(null);
    setSuccess(null);
    
    const response = await apiClient.getMahasiswa();
    
    if (response.error) {
      setError(`Error: ${response.error}`);
    } else {
      setMahasiswa(response.data || []);
      setSuccess(`Berhasil mengambil ${response.data?.length || 0} data mahasiswa`);
    }
    
    setLoading(false);
  };

  const handleCreate = async () => {
    if (!formData.nim || !formData.nama || !formData.angkatan) {
      setError('NIM, Nama, dan Angkatan harus diisi');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);
    
    const response = await apiClient.createMahasiswa(formData);
    
    if (response.error) {
      setError(`Error: ${response.error}`);
    } else {
      setSuccess('Mahasiswa berhasil dibuat');
      setFormData({ 
        nim: '', 
        nama: '', 
        angkatan: new Date().getFullYear(),
        prodi_id: '',
        email: '', 
        telepon: '' 
      });
      handleGetAll(); // Refresh data
    }
    
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus mahasiswa ini?')) {
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);
    
    const response = await apiClient.deleteMahasiswa(id);
    
    if (response.error) {
      setError(`Error: ${response.error}`);
    } else {
      setSuccess('Mahasiswa berhasil dihapus');
      handleGetAll(); // Refresh data
    }
    
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <Card 
        title="Testing API Mahasiswa" 
        subtitle="Test semua endpoint CRUD untuk mahasiswa"
        icon="people"
        headerAction={
          <Button 
            onClick={handleGetAll} 
            loading={loading}
            icon="refresh"
            variant="secondary"
          >
            Refresh Data
          </Button>
        }
      >
        <div className="space-y-6">
          {/* Get All Button */}
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="material-icons text-blue-600">download</span>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-slate-900">Get All Mahasiswa</h4>
                <p className="text-sm text-slate-600">Mengambil semua data mahasiswa dari API</p>
              </div>
            </div>
            <Button onClick={handleGetAll} loading={loading} icon="refresh">
              Get All
            </Button>
          </div>

          {/* Create Form */}
          <div className="border-t border-slate-200 pt-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="material-icons text-green-600">person_add</span>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-slate-900">Create Mahasiswa</h4>
                <p className="text-sm text-slate-600">Tambahkan data mahasiswa baru ke sistem</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  NIM <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.nim}
                  onChange={(e) => setFormData({ ...formData, nim: e.target.value })}
                  className="input-modern"
                  placeholder="Masukkan NIM"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Nama Lengkap <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.nama}
                  onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                  className="input-modern"
                  placeholder="Masukkan Nama Lengkap"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Angkatan <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={formData.angkatan}
                  onChange={(e) => setFormData({ ...formData, angkatan: parseInt(e.target.value) || new Date().getFullYear() })}
                  className="input-modern"
                  placeholder="Masukkan Angkatan"
                  min="2000"
                  max="2030"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Prodi ID
                </label>
                <input
                  type="text"
                  value={formData.prodi_id || ''}
                  onChange={(e) => setFormData({ ...formData, prodi_id: e.target.value })}
                  className="input-modern"
                  placeholder="Masukkan Prodi ID (opsional)"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email || ''}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="input-modern"
                  placeholder="Masukkan Email (opsional)"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Telepon
                </label>
                <input
                  type="text"
                  value={formData.telepon || ''}
                  onChange={(e) => setFormData({ ...formData, telepon: e.target.value })}
                  className="input-modern"
                  placeholder="Masukkan Telepon (opsional)"
                />
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <Button 
                onClick={handleCreate} 
                loading={loading} 
                variant="success"
                icon="save"
                size="lg"
              >
                Create Mahasiswa
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Alerts */}
      {error && <Alert type="error">{error}</Alert>}
      {success && <Alert type="success">{success}</Alert>}

      {/* Data Display */}
      {mahasiswa.length > 0 && (
        <Card 
          title="Data Mahasiswa" 
          subtitle={`Total: ${mahasiswa.length} mahasiswa`}
          icon="list_alt"
        >
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    NIM
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Nama
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Angkatan
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Telepon
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {mahasiswa.map((mhs) => (
                  <tr key={mhs.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                          <span className="material-icons text-blue-600 text-sm">badge</span>
                        </div>
                        <span className="text-sm font-semibold text-slate-900">{mhs.nim}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-slate-900">{mhs.nama}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {mhs.angkatan}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-slate-600">{mhs.email || '-'}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-slate-600">{mhs.telepon || '-'}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <Button
                        onClick={() => handleDelete(mhs.id)}
                        variant="danger"
                        size="sm"
                        loading={loading}
                        icon="delete"
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}

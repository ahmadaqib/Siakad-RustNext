'use client';

import { useState } from 'react';
import { apiClient, MataKuliah, CreateMataKuliahRequest } from '@/lib/api';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Alert from '@/components/ui/Alert';

export default function MataKuliahTest() {
  const [mataKuliah, setMataKuliah] = useState<MataKuliah[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [formData, setFormData] = useState<CreateMataKuliahRequest>({
    kode: '',
    nama: '',
    sks: 0,
    semester: 0,
  });

  const handleGetAll = async () => {
    setLoading(true);
    setError(null);
    setSuccess(null);
    
    const response = await apiClient.getMataKuliah();
    
    if (response.error) {
      setError(`Error: ${response.error}`);
    } else {
      setMataKuliah(response.data || []);
      setSuccess(`Berhasil mengambil ${response.data?.length || 0} data mata kuliah`);
    }
    
    setLoading(false);
  };

  const handleCreate = async () => {
    if (!formData.kode || !formData.nama || formData.sks <= 0 || formData.semester <= 0) {
      setError('Semua field harus diisi dengan benar');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);
    
    const response = await apiClient.createMataKuliah(formData);
    
    if (response.error) {
      setError(`Error: ${response.error}`);
    } else {
      setSuccess('Mata kuliah berhasil dibuat');
      setFormData({ kode: '', nama: '', sks: 0, semester: 0 });
      handleGetAll(); // Refresh data
    }
    
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus mata kuliah ini?')) {
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);
    
    const response = await apiClient.deleteMataKuliah(id);
    
    if (response.error) {
      setError(`Error: ${response.error}`);
    } else {
      setSuccess('Mata kuliah berhasil dihapus');
      handleGetAll(); // Refresh data
    }
    
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <Card 
        title="Testing API Mata Kuliah" 
        subtitle="Test semua endpoint CRUD untuk mata kuliah"
        icon="menu_book"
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
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="material-icons text-green-600">download</span>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-slate-900">Get All Mata Kuliah</h4>
                <p className="text-sm text-slate-600">Mengambil semua data mata kuliah dari API</p>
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
                <span className="material-icons text-green-600">add_box</span>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-slate-900">Create Mata Kuliah</h4>
                <p className="text-sm text-slate-600">Tambahkan mata kuliah baru ke sistem</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Kode Mata Kuliah <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.kode}
                  onChange={(e) => setFormData({ ...formData, kode: e.target.value })}
                  className="input-modern"
                  placeholder="Masukkan Kode (e.g., CS101)"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Nama Mata Kuliah <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.nama}
                  onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                  className="input-modern"
                  placeholder="Masukkan Nama Mata Kuliah"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  SKS <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  min="1"
                  max="6"
                  value={formData.sks}
                  onChange={(e) => setFormData({ ...formData, sks: parseInt(e.target.value) || 0 })}
                  className="input-modern"
                  placeholder="Masukkan SKS"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Semester <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  min="1"
                  max="8"
                  value={formData.semester}
                  onChange={(e) => setFormData({ ...formData, semester: parseInt(e.target.value) || 0 })}
                  className="input-modern"
                  placeholder="Masukkan Semester"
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
                Create Mata Kuliah
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Alerts */}
      {error && <Alert type="error">{error}</Alert>}
      {success && <Alert type="success">{success}</Alert>}

      {/* Data Display */}
      {mataKuliah.length > 0 && (
        <Card 
          title="Data Mata Kuliah" 
          subtitle={`Total: ${mataKuliah.length} mata kuliah`}
          icon="list_alt"
        >
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Kode
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Nama
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    SKS
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Semester
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {mataKuliah.map((mk) => (
                  <tr key={mk.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                          <span className="material-icons text-green-600 text-sm">book</span>
                        </div>
                        <span className="text-sm font-semibold text-slate-900">{mk.kode}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-slate-900">{mk.nama}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {mk.sks} SKS
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                        Semester {mk.semester}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <Button
                        onClick={() => handleDelete(mk.id)}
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

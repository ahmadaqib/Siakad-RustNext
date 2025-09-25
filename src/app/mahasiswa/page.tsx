import Layout from '@/components/layout/Layout';
import MahasiswaTest from '@/components/testing/MahasiswaTest';

export default function MahasiswaPage() {
  return (
    <Layout title="Testing Mahasiswa" subtitle="Test semua endpoint CRUD untuk data mahasiswa">
      <MahasiswaTest />
    </Layout>
  );
}

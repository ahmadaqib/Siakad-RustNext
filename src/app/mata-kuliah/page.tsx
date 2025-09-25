import Layout from '@/components/layout/Layout';
import MataKuliahTest from '@/components/testing/MataKuliahTest';

export default function MataKuliahPage() {
  return (
    <Layout title="Testing Mata Kuliah" subtitle="Test semua endpoint CRUD untuk data mata kuliah">
      <MataKuliahTest />
    </Layout>
  );
}

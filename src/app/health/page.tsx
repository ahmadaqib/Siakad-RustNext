import Layout from '@/components/layout/Layout';
import HealthTest from '@/components/testing/HealthTest';

export default function HealthPage() {
  return (
    <Layout title="Health Check" subtitle="Test koneksi dan status API server">
      <HealthTest />
    </Layout>
  );
}

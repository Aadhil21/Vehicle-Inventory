import { requireAdmin } from '../../lib/auth-guard';
import AdminSidebar from '../../components/layout/AdminSidebar';
import styles from './layout.module.css';

export default async function AdminLayout({ children }) {
  await requireAdmin();

  return (
    <div className={styles.layout}>
      <AdminSidebar />
      <div className={styles.content}>
        {children}
      </div>
    </div>
  );
}

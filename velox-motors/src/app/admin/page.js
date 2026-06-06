import prisma from '../../lib/prisma';
import { formatCurrency } from '../../lib/utils';
import StatsCard from '../../components/admin/StatsCard';
import styles from './page.module.css';

export const metadata = {
  title: 'Admin Dashboard — VELOX Motors',
};

export default async function AdminDashboardPage() {
  const [vehicleCount, userCount, inquiryCount, newInquiries, featuredCount] = await Promise.all([
    prisma.vehicle.count(),
    prisma.user.count(),
    prisma.inquiry.count(),
    prisma.inquiry.count({ where: { status: 'NEW' } }),
    prisma.vehicle.count({ where: { featured: true } }),
  ]);

  const totalValue = await prisma.vehicle.aggregate({
    _sum: { price: true },
    where: { status: 'AVAILABLE' },
  });

  const recentInquiries = await prisma.inquiry.findMany({
    take: 5,
    orderBy: { createdAt: 'desc' },
    include: { user: true, vehicle: true },
  });

  return (
    <div>
      <h1 className={styles.title}>Dashboard</h1>
      <p className={styles.subtitle}>Overview of your dealership</p>

      <div className={styles.statsGrid}>
        <StatsCard
          title="Total Vehicles"
          value={vehicleCount}
          icon="🚗"
          color="var(--color-accent-primary)"
        />
        <StatsCard
          title="Total Users"
          value={userCount}
          icon="👥"
          color="var(--color-accent-hypercar)"
        />
        <StatsCard
          title="Inquiries"
          value={inquiryCount}
          icon="📩"
          color="var(--color-accent-motorcycle)"
          trend={newInquiries > 0 ? `${newInquiries} new` : undefined}
        />
        <StatsCard
          title="Portfolio Value"
          value={formatCurrency(totalValue._sum.price || 0)}
          icon="💰"
          color="var(--color-success)"
        />
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Recent Inquiries</h2>
        {recentInquiries.length > 0 ? (
          <div className={styles.inquiryList}>
            {recentInquiries.map((inq) => (
              <div key={inq.id} className={styles.inquiryItem}>
                <div className={styles.inquiryInfo}>
                  <span className={styles.inquiryUser}>{inq.user.name}</span>
                  <span className={styles.inquiryVehicle}>
                    {inq.vehicle.make} {inq.vehicle.model}
                  </span>
                </div>
                <span className={`${styles.inquiryStatus} ${styles[`status_${inq.status}`]}`}>
                  {inq.status}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className={styles.empty}>No inquiries yet.</p>
        )}
      </div>
    </div>
  );
}

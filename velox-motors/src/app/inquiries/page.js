import prisma from '../../lib/prisma';
import { requireAuth } from '../../lib/auth-guard';
import { formatDateShort, getInquiryStatusLabel, getInquiryStatusColor } from '../../lib/utils';
import Badge from '../../components/ui/Badge';
import styles from './page.module.css';

export const metadata = {
  title: 'My Inquiries — VELOX Motors',
};

export default async function InquiriesPage() {
  const session = await requireAuth();

  const inquiries = await prisma.inquiry.findMany({
    where: { userId: session.user.id },
    include: { vehicle: true },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>📩 My Inquiries</h1>
        <p className={styles.subtitle}>
          {inquiries.length} inquiry{inquiries.length !== 1 ? ' requests' : ' request'}
        </p>

        {inquiries.length > 0 ? (
          <div className={styles.list}>
            {inquiries.map((inquiry) => (
              <div key={inquiry.id} className={styles.card}>
                <div className={styles.cardHeader}>
                  <div>
                    <h3 className={styles.vehicleName}>
                      {inquiry.vehicle.make} {inquiry.vehicle.model}
                    </h3>
                    <span className={styles.date}>{formatDateShort(inquiry.createdAt)}</span>
                  </div>
                  <Badge variant="custom" color={getInquiryStatusColor(inquiry.status)}>
                    {getInquiryStatusLabel(inquiry.status)}
                  </Badge>
                </div>
                <p className={styles.message}>{inquiry.message}</p>
                {inquiry.adminNotes && (
                  <div className={styles.notes}>
                    <span className={styles.notesLabel}>Response:</span>
                    <p>{inquiry.adminNotes}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>📭</span>
            <p>No inquiries yet. Find a vehicle you like and send us a message!</p>
          </div>
        )}
      </div>
    </div>
  );
}

import prisma from '../../../lib/prisma';
import InquiryTable from '../../../components/admin/InquiryTable';

export const metadata = {
  title: 'Manage Inquiries — VELOX Motors Admin',
};

export default async function AdminInquiriesPage() {
  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      user: true,
      vehicle: true,
    },
  });

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, marginBottom: '4px' }}>
        Inquiries
      </h1>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--space-xl)' }}>
        {inquiries.length} total inquiries
      </p>

      {inquiries.length > 0 ? (
        <InquiryTable inquiries={inquiries} />
      ) : (
        <p style={{ color: 'var(--color-text-muted)', textAlign: 'center', padding: 'var(--space-3xl)' }}>
          No inquiries yet.
        </p>
      )}
    </div>
  );
}

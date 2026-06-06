import prisma from '../../../lib/prisma';
import { getSession } from '../../../lib/auth-guard';
import UserTable from '../../../components/admin/UserTable';

export const metadata = {
  title: 'Manage Users — VELOX Motors Admin',
};

export default async function AdminUsersPage() {
  const session = await getSession();
  const users = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, marginBottom: '4px' }}>
        Users
      </h1>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--space-xl)' }}>
        {users.length} registered users
      </p>
      <UserTable users={users} currentUserId={session.user.id} />
    </div>
  );
}

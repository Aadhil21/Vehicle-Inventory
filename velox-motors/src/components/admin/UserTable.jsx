'use client';
import { useState, useTransition } from 'react';
import { setUserRole } from '../../actions/userActions';
import { useToast } from '../ui/Toast';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { formatDateShort } from '../../lib/utils';
import styles from './UserTable.module.css';

export default function UserTable({ users: initialUsers, currentUserId }) {
  const [users, setUsers] = useState(initialUsers);
  const { addToast } = useToast();
  const [isPending, startTransition] = useTransition();

  const handleRoleChange = (userId, newRole) => {
    if (userId === currentUserId) {
      addToast('You cannot change your own role', 'error');
      return;
    }

    startTransition(async () => {
      const result = await setUserRole(userId, newRole);
      if (result.error) {
        addToast(result.error, 'error');
      } else {
        setUsers(users.map(u => u.id === userId ? { ...u, role: newRole } : u));
        addToast(`User role updated to ${newRole}`, 'success');
      }
    });
  };

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>User</th>
            <th>Email</th>
            <th>Role</th>
            <th>Joined</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>
                <span className={styles.name}>{user.name}</span>
              </td>
              <td className={styles.email}>{user.email}</td>
              <td>
                <Badge variant={user.role === 'ADMIN' ? 'info' : 'default'}>
                  {user.role}
                </Badge>
              </td>
              <td className={styles.date}>{formatDateShort(user.createdAt)}</td>
              <td>
                {user.id !== currentUserId && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRoleChange(user.id, user.role === 'ADMIN' ? 'USER' : 'ADMIN')}
                    disabled={isPending}
                  >
                    {user.role === 'ADMIN' ? 'Demote' : 'Promote'}
                  </Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

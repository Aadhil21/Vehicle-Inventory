'use client';
import { useState, useTransition } from 'react';
import { useSession } from 'next-auth/react';
import { updateProfile } from '../../actions/userActions';
import { useToast } from '../../components/ui/Toast';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import styles from './page.module.css';

export default function ProfilePage() {
  const { data: session, update } = useSession();
  const { addToast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [name, setName] = useState(session?.user?.name || '');
  const [phone, setPhone] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.set('name', name);
    formData.set('phone', phone);
    if (currentPassword) formData.set('currentPassword', currentPassword);
    if (newPassword) formData.set('newPassword', newPassword);

    startTransition(async () => {
      const result = await updateProfile(formData);
      if (result.error) {
        addToast(result.error, 'error');
      } else {
        addToast('Profile updated successfully!', 'success');
        setCurrentPassword('');
        setNewPassword('');
      }
    });
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>My Profile</h1>
        <p className={styles.subtitle}>Manage your account settings</p>

        <div className={styles.card}>
          <div className={styles.userInfo}>
            <div className={styles.avatar}>
              {session?.user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className={styles.userName}>{session?.user?.name}</h2>
              <p className={styles.userEmail}>{session?.user?.email}</p>
              <span className={styles.role}>{session?.user?.role}</span>
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Edit Profile</h3>
          <form onSubmit={handleSubmit} className={styles.form}>
            <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} required />
            <Input label="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+49..." />
            
            <div className={styles.divider} />
            <h4 className={styles.sectionTitle}>Change Password</h4>
            <Input label="Current Password" type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
            <Input label="New Password" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} minLength={6} />
            
            <Button type="submit" loading={isPending}>
              Save Changes
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}

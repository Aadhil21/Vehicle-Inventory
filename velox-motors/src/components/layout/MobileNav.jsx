'use client';
import Link from 'next/link';
import { signOut } from 'next-auth/react';
import { useEffect } from 'react';
import styles from './MobileNav.module.css';

export default function MobileNav({ isOpen, onClose, session }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <>
      <div className={`${styles.overlay} ${isOpen ? styles.active : ''}`} onClick={onClose} />
      <div className={`${styles.drawer} ${isOpen ? styles.active : ''}`}>
        <div className={styles.header}>
          <span className={styles.title}>Menu</span>
          <button className={styles.close} onClick={onClose}>✕</button>
        </div>

        <nav className={styles.nav}>
          <Link href="/" className={styles.link} onClick={onClose}>
            🏠 Home
          </Link>
          <Link href="/catalog/electric-hypercar" className={styles.link} onClick={onClose}>
            ⚡ Electric Hypercars
          </Link>
          <Link href="/catalog/vintage-motorcycle" className={styles.link} onClick={onClose}>
            🏍️ Vintage Motorcycles
          </Link>
          <Link href="/contact" className={styles.link} onClick={onClose}>
            ✉️ Contact
          </Link>

          <div className={styles.divider} />

          {session ? (
            <>
              <Link href="/profile" className={styles.link} onClick={onClose}>
                👤 Profile
              </Link>
              <Link href="/favorites" className={styles.link} onClick={onClose}>
                ❤️ Favorites
              </Link>
              <Link href="/inquiries" className={styles.link} onClick={onClose}>
                📩 My Inquiries
              </Link>
              {session.user.role === 'ADMIN' && (
                <Link href="/admin" className={styles.link} onClick={onClose}>
                  ⚙️ Admin Panel
                </Link>
              )}
              <div className={styles.divider} />
              <button
                className={styles.link}
                onClick={() => {
                  onClose();
                  signOut({ callbackUrl: '/' });
                }}
              >
                🚪 Sign Out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className={styles.link} onClick={onClose}>
                🔑 Sign In
              </Link>
              <Link href="/register" className={styles.link} onClick={onClose}>
                ✨ Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </>
  );
}

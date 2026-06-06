'use client';
import { useSession, signOut } from 'next-auth/react';
import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import styles from './Header.module.css';
import MobileNav from './MobileNav';

export default function Header() {
  const { data: session } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          <Link href="/" className={styles.logo}>
            <span className={styles.logoIcon}>⚡</span>
            <span className={styles.logoText}>VELOX</span>
            <span className={styles.logoSub}>MOTORS</span>
          </Link>

          <nav className={styles.nav}>
            <Link href="/catalog/electric-hypercar" className={styles.navLink}>
              <span className={styles.navIcon}>⚡</span> Hypercars
            </Link>
            <Link href="/catalog/vintage-motorcycle" className={styles.navLink}>
              <span className={styles.navIcon}>🏍️</span> Motorcycles
            </Link>
            <Link href="/contact" className={styles.navLink}>
              Contact
            </Link>
          </nav>

          <div className={styles.actions}>
            {session ? (
              <div className={styles.userMenu} ref={menuRef}>
                <button
                  className={styles.userButton}
                  onClick={() => setMenuOpen(!menuOpen)}
                >
                  <span className={styles.avatar}>
                    {session.user.name?.charAt(0).toUpperCase()}
                  </span>
                  <span className={styles.userName}>{session.user.name}</span>
                  <span className={styles.chevron}>▾</span>
                </button>
                {menuOpen && (
                  <div className={styles.dropdown}>
                    <div className={styles.dropdownHeader}>
                      <span className={styles.dropdownName}>{session.user.name}</span>
                      <span className={styles.dropdownEmail}>{session.user.email}</span>
                    </div>
                    <div className={styles.dropdownDivider} />
                    <Link href="/profile" className={styles.dropdownItem} onClick={() => setMenuOpen(false)}>
                      👤 Profile
                    </Link>
                    <Link href="/favorites" className={styles.dropdownItem} onClick={() => setMenuOpen(false)}>
                      ❤️ Favorites
                    </Link>
                    <Link href="/inquiries" className={styles.dropdownItem} onClick={() => setMenuOpen(false)}>
                      📩 My Inquiries
                    </Link>
                    {session.user.role === 'ADMIN' && (
                      <>
                        <div className={styles.dropdownDivider} />
                        <Link href="/admin" className={styles.dropdownItem} onClick={() => setMenuOpen(false)}>
                          ⚙️ Admin Panel
                        </Link>
                      </>
                    )}
                    <div className={styles.dropdownDivider} />
                    <button
                      className={styles.dropdownItem}
                      onClick={() => signOut({ callbackUrl: '/' })}
                    >
                      🚪 Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className={styles.authButtons}>
                <Link href="/login" className={styles.loginButton}>
                  Sign In
                </Link>
                <Link href="/register" className={styles.registerButton}>
                  Register
                </Link>
              </div>
            )}

            <button
              className={styles.hamburger}
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <MobileNav
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        session={session}
      />
    </>
  );
}

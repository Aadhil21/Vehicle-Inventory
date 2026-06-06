import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span className={styles.logoIcon}>⚡</span>
              <span className={styles.logoText}>VELOX MOTORS</span>
            </div>
            <p className={styles.tagline}>
              Where the future of electric performance meets the soul of vintage craftsmanship.
            </p>
          </div>

          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Showroom</h4>
            <Link href="/catalog/electric-hypercar" className={styles.link}>Electric Hypercars</Link>
            <Link href="/catalog/vintage-motorcycle" className={styles.link}>Vintage Motorcycles</Link>
            <Link href="/catalog" className={styles.link}>Full Catalog</Link>
          </div>

          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Company</h4>
            <Link href="/contact" className={styles.link}>Contact</Link>
            <span className={styles.link}>Impressum</span>
            <span className={styles.link}>Datenschutz</span>
          </div>

          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Visit Us</h4>
            <p className={styles.address}>
              Friedrichstraße 123<br />
              10117 Berlin, Germany
            </p>
            <p className={styles.hours}>
              Mon – Fri: 09:00 – 18:00<br />
              Sat: 10:00 – 16:00
            </p>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>
            © {new Date().getFullYear()} VELOX Motors GmbH. All rights reserved.
          </p>
          <p className={styles.made}>
            Handcrafted in Berlin 🇩🇪
          </p>
        </div>
      </div>
    </footer>
  );
}

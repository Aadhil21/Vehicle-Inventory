import Link from 'next/link';
import styles from './CategoryShowcase.module.css';

export default function CategoryShowcase() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.heading}>Two Worlds. One Obsession.</h2>
        <div className={styles.grid}>
          <Link href="/catalog/electric-hypercar" className={`${styles.card} ${styles.hypercar}`}>
            <div className={styles.cardGlow} />
            <div className={styles.cardContent}>
              <span className={styles.icon}>⚡</span>
              <h3 className={styles.cardTitle}>Electric Hypercars</h3>
              <p className={styles.cardDesc}>
                Zero emissions. Maximum velocity. From 1,400 to 2,400 HP of pure electric fury.
              </p>
              <span className={styles.cardLink}>
                Explore Collection →
              </span>
            </div>
          </Link>

          <Link href="/catalog/vintage-motorcycle" className={`${styles.card} ${styles.motorcycle}`}>
            <div className={styles.cardGlow} />
            <div className={styles.cardContent}>
              <span className={styles.icon}>🏍️</span>
              <h3 className={styles.cardTitle}>Vintage Motorcycles</h3>
              <p className={styles.cardDesc}>
                Hand-restored classics from the 1960s–70s. Each machine tells a story worth preserving.
              </p>
              <span className={styles.cardLink}>
                View Collection →
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

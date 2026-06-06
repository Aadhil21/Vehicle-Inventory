import Link from 'next/link';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.bgEffects}>
        <div className={styles.gradientOrb1} />
        <div className={styles.gradientOrb2} />
        <div className={styles.gridLines} />
      </div>

      <div className={styles.content}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          Berlin&apos;s Premier Vehicle Gallery
        </div>
        <h1 className={styles.title}>
          <span className={styles.titleLine}>The Future of</span>
          <span className={styles.titleAccent}>Performance</span>
        </h1>
        <p className={styles.subtitle}>
          Where electric hypercars pushing 2,000+ horsepower meet hand-restored vintage motorcycles from the golden age. Two worlds. One obsession.
        </p>
        <div className={styles.ctas}>
          <Link href="/catalog/electric-hypercar" className={styles.ctaPrimary}>
            <span className={styles.ctaIcon}>⚡</span>
            Explore Hypercars
          </Link>
          <Link href="/catalog/vintage-motorcycle" className={styles.ctaSecondary}>
            <span className={styles.ctaIcon}>🏍️</span>
            View Motorcycles
          </Link>
        </div>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNumber}>16+</span>
            <span className={styles.statLabel}>Vehicles</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNumber}>2</span>
            <span className={styles.statLabel}>Collections</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNumber}>∞</span>
            <span className={styles.statLabel}>Passion</span>
          </div>
        </div>
      </div>
    </section>
  );
}

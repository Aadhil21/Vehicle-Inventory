import Link from 'next/link';
import { getAllVehicleTypes } from '../../registry/vehicleRegistry';
import styles from './page.module.css';

export const metadata = {
  title: 'Catalog — VELOX Motors',
  description: 'Browse our complete collection of electric hypercars and vintage motorcycles.',
};

export default function CatalogPage() {
  const types = getAllVehicleTypes();

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Our Collections</h1>
        <p className={styles.subtitle}>Choose a collection to explore</p>
        <div className={styles.grid}>
          {types.map((type) => (
            <Link key={type.key} href={`/catalog/${type.key}`} className={styles.card}>
              <span className={styles.icon}>{type.icon}</span>
              <h2 className={styles.cardTitle}>{type.label}s</h2>
              <p className={styles.cardDesc}>{type.heroDescription}</p>
              <span className={styles.cardLink}>Browse Collection →</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

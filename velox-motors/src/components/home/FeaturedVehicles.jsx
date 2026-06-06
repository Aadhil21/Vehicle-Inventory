import Link from 'next/link';
import prisma from '../../lib/prisma';
import { formatCurrency, parseSpecs, typeToLabel } from '../../lib/utils';
import { getVehicleType } from '../../registry/vehicleRegistry';
import styles from './FeaturedVehicles.module.css';

export default async function FeaturedVehicles() {
  const vehicles = await prisma.vehicle.findMany({
    where: { featured: true },
    orderBy: { createdAt: 'desc' },
    take: 6,
  });

  if (vehicles.length === 0) return null;

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.heading}>Featured Vehicles</h2>
          <p className={styles.subheading}>Hand-picked from our collection</p>
        </div>
        <div className={styles.grid}>
          {vehicles.map((vehicle) => {
            const typeConfig = getVehicleType(vehicle.type);
            const specs = parseSpecs(vehicle.specs);
            return (
              <Link
                key={vehicle.id}
                href={`/vehicle/${vehicle.id}`}
                className={styles.card}
                style={{
                  '--card-accent': typeConfig?.accentColor || 'var(--color-accent-primary)',
                }}
              >
                <div className={styles.imageWrapper}>
                  <div
                    className={styles.imagePlaceholder}
                    style={{
                      background: `linear-gradient(135deg, ${typeConfig?.gradientFrom || '#6366f1'}22, ${typeConfig?.gradientTo || '#4f46e5'}22)`,
                    }}
                  >
                    <span className={styles.placeholderIcon}>
                      {typeConfig?.icon || '🚗'}
                    </span>
                  </div>
                  <div className={styles.cardBadge}>
                    {typeConfig?.icon} {typeToLabel(vehicle.type)}
                  </div>
                </div>
                <div className={styles.info}>
                  <h3 className={styles.name}>
                    {vehicle.make} {vehicle.model}
                  </h3>
                  <p className={styles.year}>{vehicle.year}</p>
                  <div className={styles.specRow}>
                    {specs.power_hp && (
                      <span className={styles.spec}>⚡ {specs.power_hp} HP</span>
                    )}
                    {specs.range_km && (
                      <span className={styles.spec}>📏 {specs.range_km} km</span>
                    )}
                    {specs.engine_cc && (
                      <span className={styles.spec}>🔧 {specs.engine_cc}cc</span>
                    )}
                  </div>
                  <div className={styles.price}>
                    {formatCurrency(vehicle.price, vehicle.currency)}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
        <div className={styles.viewAll}>
          <Link href="/catalog" className={styles.viewAllLink}>
            View All Vehicles →
          </Link>
        </div>
      </div>
    </section>
  );
}

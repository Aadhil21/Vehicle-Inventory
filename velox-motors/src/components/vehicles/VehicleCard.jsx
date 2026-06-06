import Link from 'next/link';
import { formatCurrency, parseSpecs, typeToLabel } from '../../lib/utils';
import { getVehicleType } from '../../registry/vehicleRegistry';
import FavoriteButton from './FavoriteButton';
import Badge from '../ui/Badge';
import styles from './VehicleCard.module.css';

export default function VehicleCard({ vehicle, isFavorited = false, showFavorite = false }) {
  const typeConfig = getVehicleType(vehicle.type);
  const specs = parseSpecs(vehicle.specs);

  return (
    <div className={styles.card} style={{ '--card-accent': typeConfig?.accentColor }}>
      <Link href={`/vehicle/${vehicle.id}`} className={styles.imageLink}>
        <div
          className={styles.image}
          style={{
            background: `linear-gradient(135deg, ${typeConfig?.gradientFrom || '#6366f1'}15, ${typeConfig?.gradientTo || '#4f46e5'}15)`,
          }}
        >
          <span className={styles.icon}>{typeConfig?.icon || '🚗'}</span>
        </div>
        <div className={styles.badges}>
          <Badge variant={vehicle.type === 'electric-hypercar' ? 'cyan' : 'amber'}>
            {typeConfig?.icon} {typeToLabel(vehicle.type)}
          </Badge>
          {vehicle.status !== 'AVAILABLE' && (
            <Badge variant={vehicle.status === 'SOLD' ? 'danger' : 'info'}>
              {vehicle.status}
            </Badge>
          )}
        </div>
      </Link>
      <div className={styles.content}>
        <div className={styles.header}>
          <Link href={`/vehicle/${vehicle.id}`}>
            <h3 className={styles.name}>{vehicle.make} {vehicle.model}</h3>
          </Link>
          {showFavorite && (
            <FavoriteButton vehicleId={vehicle.id} isFavorited={isFavorited} />
          )}
        </div>
        <p className={styles.year}>{vehicle.year}</p>
        <div className={styles.specs}>
          {specs.power_hp && <span className={styles.spec}>⚡ {specs.power_hp} HP</span>}
          {specs.top_speed_kmh && <span className={styles.spec}>💨 {specs.top_speed_kmh} km/h</span>}
          {specs.range_km && <span className={styles.spec}>📏 {specs.range_km} km</span>}
          {specs.engine_cc && <span className={styles.spec}>🔧 {specs.engine_cc}cc</span>}
          {specs.engine_type && <span className={styles.spec}>⚙️ {specs.engine_type}</span>}
        </div>
        <div className={styles.footer}>
          <span className={styles.price}>{formatCurrency(vehicle.price, vehicle.currency)}</span>
          <Link href={`/vehicle/${vehicle.id}`} className={styles.viewLink}>
            View Details →
          </Link>
        </div>
      </div>
    </div>
  );
}

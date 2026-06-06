import { getVehicleType } from '../../registry/vehicleRegistry';
import styles from './ImageGallery.module.css';

export default function ImageGallery({ vehicle }) {
  const typeConfig = getVehicleType(vehicle.type);

  return (
    <div className={styles.gallery}>
      <div
        className={styles.heroImage}
        style={{
          background: `linear-gradient(135deg, ${typeConfig?.gradientFrom || '#6366f1'}20, ${typeConfig?.gradientTo || '#4f46e5'}20)`,
        }}
      >
        <span className={styles.icon}>{typeConfig?.icon || '🚗'}</span>
        <div className={styles.label}>
          {vehicle.make} {vehicle.model}
        </div>
      </div>
    </div>
  );
}

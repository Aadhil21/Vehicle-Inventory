import { parseSpecs } from '../../lib/utils';
import { getVehicleType } from '../../registry/vehicleRegistry';
import styles from './SpecTable.module.css';

export default function SpecTable({ vehicle }) {
  const specs = parseSpecs(vehicle.specs);
  const typeConfig = getVehicleType(vehicle.type);

  if (!typeConfig) return null;

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Specifications</h2>
      {typeConfig.specGroups.map((group) => (
        <div key={group.label} className={styles.group}>
          <h3 className={styles.groupTitle}>{group.label}</h3>
          <div className={styles.specs}>
            {group.specs.map((spec) => {
              const value = specs[spec.key];
              if (value === undefined || value === null) return null;
              return (
                <div key={spec.key} className={styles.spec}>
                  <span className={styles.specIcon}>{spec.icon}</span>
                  <span className={styles.specLabel}>{spec.label}</span>
                  <span className={styles.specValue}>
                    {value}{spec.unit ? ` ${spec.unit}` : ''}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

import styles from './VehicleGrid.module.css';

export default function VehicleGrid({ children }) {
  return (
    <div className={styles.grid}>
      {children}
    </div>
  );
}

import styles from './StatsCard.module.css';

export default function StatsCard({ title, value, icon, trend, color }) {
  return (
    <div className={styles.card} style={{ '--card-color': color }}>
      <div className={styles.icon}>{icon}</div>
      <div className={styles.info}>
        <span className={styles.title}>{title}</span>
        <span className={styles.value}>{value}</span>
        {trend && <span className={styles.trend}>{trend}</span>}
      </div>
    </div>
  );
}

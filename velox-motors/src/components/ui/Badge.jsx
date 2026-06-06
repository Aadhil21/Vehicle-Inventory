import styles from './Badge.module.css';

export default function Badge({ children, variant = 'default', color, className = '' }) {
  return (
    <span
      className={`${styles.badge} ${styles[variant]} ${className}`}
      style={color ? { '--badge-color': color } : undefined}
    >
      {children}
    </span>
  );
}

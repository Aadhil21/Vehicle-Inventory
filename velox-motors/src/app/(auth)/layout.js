import styles from './layout.module.css';

export default function AuthLayout({ children }) {
  return (
    <div className={styles.layout}>
      <div className={styles.card}>
        {children}
      </div>
    </div>
  );
}

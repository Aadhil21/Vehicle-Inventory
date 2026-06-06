import styles from './Select.module.css';

export default function Select({
  label,
  options = [],
  error,
  id,
  className = '',
  placeholder = 'Select...',
  ...props
}) {
  const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className={`${styles.field} ${className}`}>
      {label && (
        <label htmlFor={selectId} className={styles.label}>
          {label}
        </label>
      )}
      <div className={styles.wrapper}>
        <select
          id={selectId}
          className={`${styles.select} ${error ? styles.error : ''}`}
          {...props}
        >
          <option value="">{placeholder}</option>
          {options.map((opt) => {
            const value = typeof opt === 'string' ? opt : opt.value;
            const label = typeof opt === 'string' ? opt : opt.label;
            return (
              <option key={value} value={value}>
                {label}
              </option>
            );
          })}
        </select>
        <span className={styles.chevron}>▾</span>
      </div>
      {error && <span className={styles.errorText}>{error}</span>}
    </div>
  );
}

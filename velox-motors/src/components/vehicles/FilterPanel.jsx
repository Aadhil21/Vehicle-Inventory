'use client';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useCallback } from 'react';
import { getVehicleType } from '../../registry/vehicleRegistry';
import styles from './FilterPanel.module.css';

export default function FilterPanel({ vehicleType }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const typeConfig = getVehicleType(vehicleType);
  const [isOpen, setIsOpen] = useState(false);

  const filters = typeConfig?.filters || [];

  const updateFilter = useCallback((key, value) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`?${params.toString()}`);
  }, [router, searchParams]);

  const clearFilters = useCallback(() => {
    router.push(`/catalog/${vehicleType}`);
  }, [router, vehicleType]);

  if (filters.length === 0) return null;

  const hasActiveFilters = filters.some((f) => searchParams.get(f.key));

  return (
    <div className={styles.panel}>
      <button className={styles.toggle} onClick={() => setIsOpen(!isOpen)}>
        <span>🔍 Filters</span>
        {hasActiveFilters && <span className={styles.activeDot} />}
        <span className={`${styles.arrow} ${isOpen ? styles.open : ''}`}>▾</span>
      </button>

      <div className={`${styles.content} ${isOpen ? styles.contentOpen : ''}`}>
        <div className={styles.filters}>
          {filters.map((filter) => (
            <div key={filter.key} className={styles.filter}>
              <label className={styles.label}>{filter.label}</label>
              {filter.type === 'select' && (
                <select
                  className={styles.select}
                  value={searchParams.get(filter.key) || ''}
                  onChange={(e) => updateFilter(filter.key, e.target.value)}
                >
                  <option value="">All</option>
                  {filter.options.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              )}
              {filter.type === 'range' && (
                <div className={styles.rangeGroup}>
                  <input
                    type="number"
                    className={styles.rangeInput}
                    placeholder={`Min`}
                    value={searchParams.get(`${filter.key}_min`) || ''}
                    onChange={(e) => updateFilter(`${filter.key}_min`, e.target.value)}
                    min={filter.min}
                    max={filter.max}
                    step={filter.step}
                  />
                  <span className={styles.rangeSep}>–</span>
                  <input
                    type="number"
                    className={styles.rangeInput}
                    placeholder={`Max`}
                    value={searchParams.get(`${filter.key}_max`) || ''}
                    onChange={(e) => updateFilter(`${filter.key}_max`, e.target.value)}
                    min={filter.min}
                    max={filter.max}
                    step={filter.step}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
        {hasActiveFilters && (
          <button className={styles.clear} onClick={clearFilters}>
            Clear All Filters
          </button>
        )}
      </div>
    </div>
  );
}

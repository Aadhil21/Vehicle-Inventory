'use client';
import { useState, useTransition } from 'react';
import Link from 'next/link';
import { formatCurrency, typeToLabel } from '../../lib/utils';
import { deleteVehicle, toggleFeatured } from '../../actions/vehicleActions';
import { useToast } from '../ui/Toast';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import styles from './VehicleTable.module.css';

export default function VehicleTable({ vehicles: initialVehicles }) {
  const [vehicles, setVehicles] = useState(initialVehicles);
  const { addToast } = useToast();
  const [isPending, startTransition] = useTransition();

  const handleDelete = (id, name) => {
    if (!confirm(`Are you sure you want to delete "${name}"?`)) return;
    
    startTransition(async () => {
      const result = await deleteVehicle(id);
      if (result.error) {
        addToast(result.error, 'error');
      } else {
        setVehicles(vehicles.filter(v => v.id !== id));
        addToast('Vehicle deleted', 'success');
      }
    });
  };

  const handleToggleFeatured = (id) => {
    startTransition(async () => {
      const result = await toggleFeatured(id);
      if (result.error) {
        addToast(result.error, 'error');
      } else {
        setVehicles(vehicles.map(v => v.id === id ? { ...v, featured: result.featured } : v));
      }
    });
  };

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Vehicle</th>
            <th>Type</th>
            <th>Year</th>
            <th>Price</th>
            <th>Status</th>
            <th>Featured</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {vehicles.map((v) => (
            <tr key={v.id}>
              <td>
                <span className={styles.vehicleName}>{v.make} {v.model}</span>
              </td>
              <td>
                <Badge variant={v.type === 'electric-hypercar' ? 'cyan' : 'amber'}>
                  {typeToLabel(v.type)}
                </Badge>
              </td>
              <td>{v.year}</td>
              <td className={styles.price}>{formatCurrency(v.price)}</td>
              <td>
                <Badge variant={v.status === 'AVAILABLE' ? 'success' : v.status === 'SOLD' ? 'danger' : 'info'}>
                  {v.status}
                </Badge>
              </td>
              <td>
                <button
                  className={`${styles.starBtn} ${v.featured ? styles.starred : ''}`}
                  onClick={() => handleToggleFeatured(v.id)}
                  disabled={isPending}
                >
                  {v.featured ? '⭐' : '☆'}
                </button>
              </td>
              <td>
                <div className={styles.actions}>
                  <Link href={`/admin/vehicles/${v.id}/edit`}>
                    <Button variant="ghost" size="sm">Edit</Button>
                  </Link>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(v.id, `${v.make} ${v.model}`)}
                    disabled={isPending}
                  >
                    Delete
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

'use client';
import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { createVehicle, updateVehicle } from '../../actions/vehicleActions';
import { getAllVehicleTypes, getVehicleType } from '../../registry/vehicleRegistry';
import { parseSpecs } from '../../lib/utils';
import { useToast } from '../ui/Toast';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Select from '../ui/Select';
import styles from './VehicleForm.module.css';

export default function VehicleForm({ vehicle = null }) {
  const router = useRouter();
  const { addToast } = useToast();
  const [isPending, startTransition] = useTransition();
  const types = getAllVehicleTypes();

  const existingSpecs = vehicle ? parseSpecs(vehicle.specs) : {};

  const [type, setType] = useState(vehicle?.type || '');
  const [make, setMake] = useState(vehicle?.make || '');
  const [model, setModel] = useState(vehicle?.model || '');
  const [year, setYear] = useState(vehicle?.year || new Date().getFullYear());
  const [price, setPrice] = useState(vehicle?.price || '');
  const [description, setDescription] = useState(vehicle?.description || '');
  const [status, setStatus] = useState(vehicle?.status || 'AVAILABLE');
  const [featured, setFeatured] = useState(vehicle?.featured || false);
  const [specs, setSpecs] = useState(existingSpecs);

  const typeConfig = getVehicleType(type);
  const formFields = typeConfig?.formFields || [];

  const handleSpecChange = (key, value) => {
    setSpecs((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.set('type', type);
    formData.set('make', make);
    formData.set('model', model);
    formData.set('year', year.toString());
    formData.set('price', price.toString());
    formData.set('description', description);
    formData.set('status', status);
    formData.set('featured', featured.toString());
    formData.set('specs', JSON.stringify(specs));

    startTransition(async () => {
      const result = vehicle
        ? await updateVehicle(vehicle.id, formData)
        : await createVehicle(formData);

      if (result.error) {
        addToast(result.error, 'error');
      } else {
        addToast(vehicle ? 'Vehicle updated!' : 'Vehicle created!', 'success');
        router.push('/admin/vehicles');
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Basic Information</h3>
        <div className={styles.grid}>
          <Select
            label="Vehicle Type"
            options={types.map((t) => ({ value: t.key, label: `${t.icon} ${t.label}` }))}
            value={type}
            onChange={(e) => {
              setType(e.target.value);
              setSpecs({});
            }}
            required
          />
          <Input label="Make" value={make} onChange={(e) => setMake(e.target.value)} required placeholder="e.g. Velox" />
          <Input label="Model" value={model} onChange={(e) => setModel(e.target.value)} required placeholder="e.g. Thunderstrike RS" />
          <Input label="Year" type="number" value={year} onChange={(e) => setYear(e.target.value)} required />
          <Input label="Price (EUR)" type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
          <Select
            label="Status"
            options={['AVAILABLE', 'SOLD', 'COMING_SOON', 'RESERVED']}
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          />
        </div>
        <Input
          type="textarea"
          label="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe this vehicle..."
          required
        />
        <label className={styles.checkbox}>
          <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} />
          <span>Featured on homepage</span>
        </label>
      </div>

      {type && formFields.length > 0 && (
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>
            {typeConfig.icon} {typeConfig.label} Specifications
          </h3>
          <div className={styles.grid}>
            {formFields.map((field) => (
              field.type === 'select' ? (
                <Select
                  key={field.key}
                  label={field.label}
                  options={field.options}
                  value={specs[field.key] || ''}
                  onChange={(e) => handleSpecChange(field.key, e.target.value)}
                  required={field.required}
                />
              ) : (
                <Input
                  key={field.key}
                  label={field.label}
                  type={field.type}
                  step={field.step}
                  value={specs[field.key] || ''}
                  onChange={(e) => handleSpecChange(field.key, field.type === 'number' ? parseFloat(e.target.value) || '' : e.target.value)}
                  required={field.required}
                />
              )
            ))}
          </div>
        </div>
      )}

      <div className={styles.actions}>
        <Button type="button" variant="secondary" onClick={() => router.back()}>
          Cancel
        </Button>
        <Button type="submit" loading={isPending}>
          {vehicle ? 'Update Vehicle' : 'Create Vehicle'}
        </Button>
      </div>
    </form>
  );
}

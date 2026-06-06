import VehicleForm from '../../../../components/admin/VehicleForm';

export const metadata = {
  title: 'Add Vehicle — VELOX Motors Admin',
};

export default function NewVehiclePage() {
  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, marginBottom: 'var(--space-xl)' }}>
        Add New Vehicle
      </h1>
      <VehicleForm />
    </div>
  );
}

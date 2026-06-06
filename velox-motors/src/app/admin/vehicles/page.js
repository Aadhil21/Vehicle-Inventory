import Link from 'next/link';
import prisma from '../../../lib/prisma';
import VehicleTable from '../../../components/admin/VehicleTable';
import Button from '../../../components/ui/Button';

export const metadata = {
  title: 'Manage Vehicles — VELOX Motors Admin',
};

export default async function AdminVehiclesPage() {
  const vehicles = await prisma.vehicle.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-xl)' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800 }}>
            Vehicles
          </h1>
          <p style={{ color: 'var(--color-text-muted)', marginTop: '4px' }}>
            {vehicles.length} vehicles in catalog
          </p>
        </div>
        <Link href="/admin/vehicles/new">
          <Button>+ Add Vehicle</Button>
        </Link>
      </div>

      <VehicleTable vehicles={vehicles} />
    </div>
  );
}

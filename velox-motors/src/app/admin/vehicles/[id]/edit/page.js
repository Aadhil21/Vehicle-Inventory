import { notFound } from 'next/navigation';
import prisma from '../../../../../lib/prisma';
import VehicleForm from '../../../../../components/admin/VehicleForm';

export const metadata = {
  title: 'Edit Vehicle — VELOX Motors Admin',
};

export default async function EditVehiclePage({ params }) {
  const vehicle = await prisma.vehicle.findUnique({
    where: { id: params.id },
  });

  if (!vehicle) {
    notFound();
  }

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, marginBottom: 'var(--space-xl)' }}>
        Edit: {vehicle.make} {vehicle.model}
      </h1>
      <VehicleForm vehicle={vehicle} />
    </div>
  );
}

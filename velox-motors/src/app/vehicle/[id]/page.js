import { notFound } from 'next/navigation';
import prisma from '../../../lib/prisma';
import { getSession } from '../../../lib/auth-guard';
import { formatCurrency, typeToLabel } from '../../../lib/utils';
import { getVehicleType } from '../../../registry/vehicleRegistry';
import ImageGallery from '../../../components/detail/ImageGallery';
import SpecTable from '../../../components/detail/SpecTable';
import InquiryForm from '../../../components/detail/InquiryForm';
import FavoriteButton from '../../../components/vehicles/FavoriteButton';
import Badge from '../../../components/ui/Badge';
import styles from './page.module.css';

export async function generateMetadata({ params }) {
  const vehicle = await prisma.vehicle.findUnique({ where: { id: params.id } });
  if (!vehicle) return { title: 'Vehicle Not Found — VELOX Motors' };
  return {
    title: `${vehicle.make} ${vehicle.model} — VELOX Motors`,
    description: vehicle.description,
  };
}

export default async function VehicleDetailPage({ params }) {
  const vehicle = await prisma.vehicle.findUnique({ where: { id: params.id } });

  if (!vehicle) {
    notFound();
  }

  const session = await getSession();
  const typeConfig = getVehicleType(vehicle.type);

  let isFavorited = false;
  if (session) {
    const fav = await prisma.favorite.findUnique({
      where: {
        userId_vehicleId: {
          userId: session.user.id,
          vehicleId: vehicle.id,
        },
      },
    });
    isFavorited = !!fav;
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.left}>
            <ImageGallery vehicle={vehicle} />
          </div>
          <div className={styles.right}>
            <div className={styles.badges}>
              <Badge variant={vehicle.type === 'electric-hypercar' ? 'cyan' : 'amber'}>
                {typeConfig?.icon} {typeToLabel(vehicle.type)}
              </Badge>
              {vehicle.status !== 'AVAILABLE' && (
                <Badge variant={vehicle.status === 'SOLD' ? 'danger' : 'info'}>
                  {vehicle.status}
                </Badge>
              )}
              {vehicle.featured && (
                <Badge variant="warning">⭐ Featured</Badge>
              )}
            </div>

            <div className={styles.titleRow}>
              <div>
                <h1 className={styles.title}>{vehicle.make} {vehicle.model}</h1>
                <p className={styles.year}>{vehicle.year}</p>
              </div>
              {session && (
                <FavoriteButton vehicleId={vehicle.id} isFavorited={isFavorited} />
              )}
            </div>

            <div className={styles.price} style={{ color: typeConfig?.accentColor }}>
              {formatCurrency(vehicle.price, vehicle.currency)}
            </div>

            <p className={styles.description}>{vehicle.description}</p>

            <SpecTable vehicle={vehicle} />

            <InquiryForm vehicleId={vehicle.id} />
          </div>
        </div>
      </div>
    </div>
  );
}

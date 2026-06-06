import prisma from '../../lib/prisma';
import { requireAuth } from '../../lib/auth-guard';
import VehicleCard from '../../components/vehicles/VehicleCard';
import VehicleGrid from '../../components/vehicles/VehicleGrid';
import styles from './page.module.css';

export const metadata = {
  title: 'My Favorites — VELOX Motors',
};

export default async function FavoritesPage() {
  const session = await requireAuth();

  const favorites = await prisma.favorite.findMany({
    where: { userId: session.user.id },
    include: { vehicle: true },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>❤️ My Favorites</h1>
        <p className={styles.subtitle}>
          {favorites.length} saved vehicle{favorites.length !== 1 ? 's' : ''}
        </p>

        {favorites.length > 0 ? (
          <VehicleGrid>
            {favorites.map((fav) => (
              <VehicleCard
                key={fav.id}
                vehicle={fav.vehicle}
                isFavorited={true}
                showFavorite={true}
              />
            ))}
          </VehicleGrid>
        ) : (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>💔</span>
            <p>No favorites yet. Browse our catalog and save vehicles you love!</p>
          </div>
        )}
      </div>
    </div>
  );
}

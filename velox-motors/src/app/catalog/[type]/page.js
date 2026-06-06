import { Suspense } from 'react';
import prisma from '../../../lib/prisma';
import { getSession } from '../../../lib/auth-guard';
import { getVehicleType } from '../../../registry/vehicleRegistry';
import { typeToLabel, parseSpecs } from '../../../lib/utils';
import VehicleCard from '../../../components/vehicles/VehicleCard';
import VehicleGrid from '../../../components/vehicles/VehicleGrid';
import FilterPanel from '../../../components/vehicles/FilterPanel';
import styles from './page.module.css';

export async function generateMetadata({ params }) {
  const { type } = params;
  const typeConfig = getVehicleType(type);
  return {
    title: `${typeConfig?.label || typeToLabel(type)}s — VELOX Motors`,
    description: typeConfig?.heroDescription || `Browse our ${typeToLabel(type)} collection.`,
  };
}

async function getVehicles(type, searchParams) {
  const where = { type };

  // Apply filters from search params
  const priceMin = searchParams?.price_min;
  const priceMax = searchParams?.price_max;
  if (priceMin || priceMax) {
    where.price = {};
    if (priceMin) where.price.gte = parseFloat(priceMin);
    if (priceMax) where.price.lte = parseFloat(priceMax);
  }

  const yearMin = searchParams?.year_min;
  const yearMax = searchParams?.year_max;
  if (yearMin || yearMax) {
    where.year = {};
    if (yearMin) where.year.gte = parseInt(yearMin);
    if (yearMax) where.year.lte = parseInt(yearMax);
  }

  const vehicles = await prisma.vehicle.findMany({
    where,
    orderBy: { createdAt: 'desc' },
  });

  // Apply spec-based filters client side (since specs is JSON)
  const typeConfig = getVehicleType(type);
  if (!typeConfig) return vehicles;

  return vehicles.filter((v) => {
    const specs = parseSpecs(v.specs);
    for (const filter of typeConfig.filters) {
      if (!filter.specKey) continue;
      
      if (filter.type === 'select') {
        const val = searchParams?.[filter.key];
        if (val && specs[filter.key] !== val) return false;
      }
      
      if (filter.type === 'range') {
        const min = searchParams?.[`${filter.key}_min`];
        const max = searchParams?.[`${filter.key}_max`];
        const specVal = parseFloat(specs[filter.key]);
        if (min && specVal < parseFloat(min)) return false;
        if (max && specVal > parseFloat(max)) return false;
      }
    }
    return true;
  });
}

export default async function CatalogTypePage({ params, searchParams }) {
  const { type } = params;
  const typeConfig = getVehicleType(type);
  const session = await getSession();

  if (!typeConfig) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <h1 className={styles.title}>Collection Not Found</h1>
          <p className={styles.subtitle}>The vehicle type &quot;{type}&quot; does not exist.</p>
        </div>
      </div>
    );
  }

  const vehicles = await getVehicles(type, searchParams);

  // Get user favorites
  let favoriteIds = [];
  if (session) {
    const favorites = await prisma.favorite.findMany({
      where: { userId: session.user.id },
      select: { vehicleId: true },
    });
    favoriteIds = favorites.map((f) => f.vehicleId);
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.icon}>{typeConfig.icon}</span>
          <h1 className={styles.title}>{typeConfig.label}s</h1>
          <p className={styles.subtitle}>{typeConfig.heroDescription}</p>
        </div>

        <Suspense fallback={null}>
          <FilterPanel vehicleType={type} />
        </Suspense>

        <div className={styles.count}>
          {vehicles.length} vehicle{vehicles.length !== 1 ? 's' : ''} found
        </div>

        {vehicles.length > 0 ? (
          <VehicleGrid>
            {vehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                isFavorited={favoriteIds.includes(vehicle.id)}
                showFavorite={!!session}
              />
            ))}
          </VehicleGrid>
        ) : (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>🔍</span>
            <p>No vehicles match your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}

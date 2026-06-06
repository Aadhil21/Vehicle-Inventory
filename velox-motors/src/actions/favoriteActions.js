'use server';
import prisma from '../lib/prisma';
import { getSession } from '../lib/auth-guard';
import { revalidatePath } from 'next/cache';

export async function toggleFavorite(vehicleId) {
  const session = await getSession();
  if (!session) {
    return { error: 'You must be logged in to favorite vehicles' };
  }

  try {
    const existing = await prisma.favorite.findUnique({
      where: {
        userId_vehicleId: {
          userId: session.user.id,
          vehicleId,
        },
      },
    });

    if (existing) {
      await prisma.favorite.delete({ where: { id: existing.id } });
      revalidatePath('/favorites');
      return { success: true, favorited: false };
    } else {
      await prisma.favorite.create({
        data: {
          userId: session.user.id,
          vehicleId,
        },
      });
      revalidatePath('/favorites');
      return { success: true, favorited: true };
    }
  } catch (error) {
    return { error: 'Failed to toggle favorite: ' + error.message };
  }
}

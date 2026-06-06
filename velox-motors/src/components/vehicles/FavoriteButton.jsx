'use client';
import { useState, useTransition } from 'react';
import { toggleFavorite } from '../../actions/favoriteActions';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import styles from './FavoriteButton.module.css';

export default function FavoriteButton({ vehicleId, isFavorited = false }) {
  const { data: session } = useSession();
  const router = useRouter();
  const [favorited, setFavorited] = useState(isFavorited);
  const [isPending, startTransition] = useTransition();

  const handleToggle = () => {
    if (!session) {
      router.push('/login');
      return;
    }

    setFavorited(!favorited);
    startTransition(async () => {
      const result = await toggleFavorite(vehicleId);
      if (result.error) {
        setFavorited(favorited);
      } else {
        setFavorited(result.favorited);
      }
    });
  };

  return (
    <button
      className={`${styles.button} ${favorited ? styles.active : ''}`}
      onClick={handleToggle}
      disabled={isPending}
      aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
    >
      {favorited ? '❤️' : '🤍'}
    </button>
  );
}

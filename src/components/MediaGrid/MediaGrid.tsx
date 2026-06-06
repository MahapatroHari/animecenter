'use client';

import React from 'react';
import Link from 'next/link';
import { AnimeItem } from '@/types/media';
import styles from './MediaGrid.module.scss';

interface MediaGridProps {
  items: AnimeItem[];
}

export default function MediaGrid({ items }: MediaGridProps) {
  if (items.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p>No results found matching your query criteria.</p>
      </div>
    );
  }

  return (
    <div className={styles.gridWrapper}>
      {items.map((anime) => (
        
        <Link 
          href={`/anime/${anime.mal_id}`} 
          key={anime.mal_id}
          className={styles.animeCard}
        >
          <div className={styles.imageContainer}>
            <img 
              src={anime.images.jpg.image_url} 
              alt={anime.title} 
              loading="lazy"
            />
            {anime.score && (
              <span className={styles.scoreBadge}>★ {anime.score}</span>
            )}
          </div>
          <div className={styles.cardMeta}>
            <h3>{anime.title}</h3>
            <p>{anime.type} • {anime.year || 'N/A'}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
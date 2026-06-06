
import React from 'react';
import { notFound } from 'next/navigation';
import { fetchAnimeById } from '@/services/animeService';
import styles from './page.module.scss';
import BackButton from '@/components/BackButton/BackButton';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function AnimeDetailsPage({ params }: PageProps) {
  const resolvedParams = await params;
  const animeId = resolvedParams.id;

  let apiPayload;
  try {
    apiPayload = await fetchAnimeById(animeId);
  } catch (error) {
    return notFound();
  }

  const anime = apiPayload.data;

  return (
    <div className={styles.detailContainer}>
      <header className={styles.detailHeader}>
        {}
        <BackButton />
      </header>

      <div className={styles.contentGrid}>
        <div className={styles.posterSection}>
          <img 
            src={anime.images.jpg.large_image_url} 
            alt={anime.title} 
            className={styles.posterImg}
          />
        </div>

        <div className={styles.infoSection}>
          <h1 className={styles.animeTitle}>{anime.title}</h1>
          {anime.title_english && <h2 className={styles.subTitle}>{anime.title_english}</h2>}

          <div className={styles.metaRow}>
            {anime.score && <span className={styles.scoreBadge}>★ {anime.score}</span>}
            <span className={styles.typeBadge}>{anime.type}</span>
            <span className={styles.statusBadge}>{anime.status}</span>
          </div>

          <div className={styles.specsTable}>
            <div className={styles.specItem}>
              <strong>Episodes:</strong> <span>{anime.episodes !== null && anime.episodes !== undefined ? anime.episodes : 'N/A'}</span>
            </div>
            <div className={styles.specItem}>
              <strong>Premiered Year:</strong> <span>{anime.year || 'N/A'}</span>
            </div>
          </div>

          <div className={styles.synopsisBlock}>
            <h3>Synopsis</h3>
            <p>{anime.synopsis || 'No background description layout data provided by the API registry.'}</p>
          </div>

          <div className={styles.genreRow}>
            {anime.genres?.map((genre: any) => (
              <span key={genre.mal_id} className={styles.genreTag}>
                {genre.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
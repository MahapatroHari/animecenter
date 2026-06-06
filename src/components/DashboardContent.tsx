'use client';

import React, { useState, Suspense } from 'react';
import SearchBar from './SearchBar/SearchBar';
import MediaGrid from './MediaGrid/MediaGrid';
import SkeletonGrid from './SkeletonGrid/SkeletonGrid';
import styles from '@/app/page.module.scss';

interface DashboardContentProps {
  initialItems: any[];
}

export default function DashboardContent({ initialItems }: DashboardContentProps) {
  const [isSearching, setIsSearching] = useState(false);

  return (
    <section className={styles.workspaceLayout}>
      <Suspense fallback={<div style={{ color: '#9ca3af', fontSize: '0.875rem', textAlign: 'center' }}>Loading layout tools...</div>}>
        <SearchBar onLoadingChange={(loading) => setIsSearching(loading)} />
      </Suspense>

      {}
      {isSearching ? (
        <SkeletonGrid />
      ) : (
        <MediaGrid items={initialItems} />
      )}
    </section>
  );
}
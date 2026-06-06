
import React from 'react';
import { fetchAnimeData } from '@/services/animeService';
import DashboardContent from '@/components/DashboardContent';

interface PageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function Home({ searchParams }: PageProps) {
  const resolvedParams = await searchParams;
  const currentQuery = resolvedParams.q || '';
  
  const animeData = await fetchAnimeData(currentQuery);

  return (
    <DashboardContent initialItems={animeData.data} />
  );
}
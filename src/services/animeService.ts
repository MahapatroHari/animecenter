
import { JikanApiResponse } from '@/types/media';

export async function fetchAnimeData(searchQuery: string = ''): Promise<JikanApiResponse> {
  const baseUrl = 'https://api.jikan.moe/v4/anime';


  const targetUrl = searchQuery
    ? `${baseUrl}?q=${encodeURIComponent(searchQuery)}&limit=20`
    : `${baseUrl}?order_by=favorites&sort=desc&limit=20`;

  const res = await fetch(targetUrl, {
    next: { revalidate: 3600 } // Cache data on the Next.js server for 1 hour to prevent API rate limits
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data from Jikan third-party API payload');
  }

  return res.json();
}

// Add this function at the bottom of src/services/animeService.ts

// Fetch complete detail payloads for a single specific media asset ID
export async function fetchAnimeById(id: string): Promise<{ data: any }> {
  const url = `https://api.jikan.moe/v4/anime/${id}`;

  const res = await fetch(url, {
    next: { revalidate: 3600 } // Cache results on the server for 1 hour to protect performance limits
  });

  if (!res.ok) {
    if (res.status === 404) {
      throw new Error('Requested media record not found inside the API index');
    }
    throw new Error('Network failure parsing single resource data packet');
  }

  return res.json();
}
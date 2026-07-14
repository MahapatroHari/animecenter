
import { JikanApiResponse } from '@/types/media';

const JIKAN_BASE_URL = 'https://api.jikan.moe/v4/anime';
const JIKAN_TOP_ANIME_URL = 'https://api.jikan.moe/v4/top/anime';
const DEFAULT_REVALIDATE = 3600;
const MAX_RETRIES = 2;

const EMPTY_JIKAN_RESPONSE: JikanApiResponse = {
  data: [],
  pagination: {
    last_visible_page: 0,
    has_next_page: false
  }
};

async function fetchJsonWithRetry<T>(url: string, init?: RequestInit, retries = MAX_RETRIES): Promise<T> {
  let lastError: Error | null = null;

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      const res = await fetch(url, init);

      if (res.ok) {
        return res.json();
      }

      if (res.status === 404) {
        throw new Error('Requested media record not found inside the API index');
      }

      if (res.status >= 500 && attempt < retries) {
        lastError = new Error(`Jikan returned ${res.status}`);
        continue;
      }

      throw new Error('Failed to fetch data from Jikan third-party API payload');
    } catch (error) {
      if (error instanceof Error && error.message === 'Requested media record not found inside the API index') {
        throw error;
      }

      lastError = error instanceof Error ? error : new Error('Failed to fetch data from Jikan third-party API payload');

      if (attempt < retries) {
        await new Promise((resolve) => setTimeout(resolve, 250 * (attempt + 1)));
        continue;
      }

      throw lastError;
    }
  }

  throw lastError ?? new Error('Failed to fetch data from Jikan third-party API payload');
}

export async function fetchAnimeData(searchQuery: string = ''): Promise<JikanApiResponse> {
  const targetUrl = searchQuery
    ? `${JIKAN_BASE_URL}?q=${encodeURIComponent(searchQuery)}&limit=20`
    : `${JIKAN_BASE_URL}?order_by=favorites&sort=desc&limit=20`;

  try {
    return await fetchJsonWithRetry<JikanApiResponse>(targetUrl, {
      next: { revalidate: DEFAULT_REVALIDATE }
    });
  } catch (error) {
    if (!searchQuery) {
      try {
        return await fetchJsonWithRetry<JikanApiResponse>(JIKAN_TOP_ANIME_URL, {
          next: { revalidate: DEFAULT_REVALIDATE }
        });
      } catch {
        return EMPTY_JIKAN_RESPONSE;
      }
    }

    if (error instanceof Error && error.message === 'Requested media record not found inside the API index') {
      throw error;
    }

    return EMPTY_JIKAN_RESPONSE;
  }
}

export async function fetchAnimeById(id: string): Promise<{ data: any }> {
  const url = `${JIKAN_BASE_URL}/${id}`;

  return fetchJsonWithRetry<{ data: any }>(url, {
    next: { revalidate: DEFAULT_REVALIDATE }
  });
}
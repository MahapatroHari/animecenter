

export interface AnimeImage {
  jpg: {
    image_url: string;
    large_image_url: string;
  };
}

export interface AnimeGenre {
  mal_id: number;
  name: string;
}

export interface AnimeItem {
  mal_id: number;
  title: string;
  title_english: string | null;
  synopsis: string | null;
  images: AnimeImage;
  score: number | null;
  type: string; 
  episodes: number | null;
  status: string;
  year: number | null;
  genres: AnimeGenre[];
  trailer: {
    youtube_id: string | null;
    url: string | null;
  };
}


export interface JikanApiResponse {
  data: AnimeItem[];
  pagination: {
    last_visible_page: number;
    has_next_page: boolean;
  };
}


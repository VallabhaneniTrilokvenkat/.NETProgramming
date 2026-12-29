export interface ImageSize { medium: string | null; original: string | null; }
export interface Rating { average: number | null; }
export interface Show {
  id: number; name: string; image: ImageSize | null; language: string | null;
  genres: string[] | null; rating: Rating | null; runtime: number | null;
  status: string | null; premiered: string | null; officialSite: string | null;
  summary: string | null;
}
export interface Episode {
  id: number; name: string; season: number; number: number | null;
  runtime: number | null; airdate: string | null; image: ImageSize | null;
  summary: string | null;
}
export interface ShowSearchResult { score: number; show: Show; }

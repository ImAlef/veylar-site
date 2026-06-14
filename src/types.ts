export interface Faction {
  key: string;
  name: string;
  en: string;
  glow: string;
  accent: string;
  count: number;
}
export interface CardImage {
  full: string;
  thumb: string;
}
export interface Manifest {
  factions: Faction[];
  cards: { key: string; images: CardImage[] }[];
  backs: string[];
  game: string[];
}

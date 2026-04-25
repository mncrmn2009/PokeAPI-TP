
export interface PokemonListItem {
  name: string;
  url: string;
}


export interface PokemonListResponse {
  count: number;
  results: PokemonListItem[];
}


export interface PokemonType {
  slot: number;
  type: {
    name: string;
    url: string;
  };
}


export interface PokemonStat {
  base_stat: number;
  stat: {
    name: string;
  };
}


export interface PokemonSprites {
  front_default: string | null;
  front_shiny: string | null;
}


export interface PokemonDetail {
  id: number;
  name: string;
  height: number; 
  weight: number;
  base_experience: number;
  types: PokemonType[];
  stats: PokemonStat[];
  sprites: PokemonSprites;
}

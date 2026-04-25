import type { PokemonListItem } from './pokemon';
import { PokemonCard } from './PokemonCard';

interface PokemonListProps {
  pokemons: PokemonListItem[];
  selected: string | null;
  onSelect: (name: string) => void;
}

export function PokemonList({
  pokemons,
  selected,
  onSelect,
}: PokemonListProps) {
  return (
    <div className="grid grid-cols-3 gap-2 p-3 max-w-4xl mx-auto">
      {pokemons.map((pokemon) => (
        <PokemonCard
          key={pokemon.name}
          name={pokemon.name}
          isSelected={selected === pokemon.name}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

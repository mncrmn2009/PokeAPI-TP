import { useEffect, useState } from 'react';
import type { PokemonListItem, PokemonListResponse } from './components/pokemon';
import { PokemonList } from './components/PokemonList';

function App() {
  const [pokemons, setPokemons] = useState<PokemonListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    const fetchPokemons = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(
          'https://pokeapi.co/api/v2/pokemon?limit=20'
        );
        if (!response.ok) {
          throw new Error('Failed to fetch pokémon list');
        }
        const data: PokemonListResponse = await response.json();
        setPokemons(data.results);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        setError(message);
        setPokemons([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemons();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-blue-50">
      <header className="bg-red-600 text-white py-6 shadow-lg">
        <h1 className="text-4xl font-bold">Pokédex</h1>
        <p className="text-sm mt-1">Consume datos de PokéAPI</p>
      </header>

      <main className="flex-1">
        {loading && (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <span className="ml-4 text-lg font-semibold text-gray-700">
              Cargando Pokémon...
            </span>
          </div>
        )}

        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 m-4">
            <p className="font-bold">Error</p>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && pokemons.length > 0 && (
          <>
            <div className="text-center py-4">
              <p className="text-gray-700">
                Mostrando {pokemons.length} Pokémon. Haz clic en uno para ver
                detalles.
              </p>
            </div>
            <PokemonList
              pokemons={pokemons}
              selected={selected}
              onSelect={setSelected}
            />
          </>
        )}

        {!loading && !error && pokemons.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-700 text-lg">No se encontraron Pokémon</p>
          </div>
        )}
      </main>

      <footer className="bg-gray-800 text-white text-center py-4 mt-8">
        <p className="text-sm">
          Datos proporcionados por{' '}
          <a
            href="https://pokeapi.co"
            className="text-yellow-300 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            PokéAPI
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;

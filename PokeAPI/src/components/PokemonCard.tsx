import { useEffect, useState } from 'react';
import type { PokemonDetail } from './pokemon';

interface PokemonCardProps {
  name: string;
  isSelected: boolean;
  onSelect: (name: string) => void;
}

export function PokemonCard({ name, isSelected, onSelect }: PokemonCardProps) {
  const [detail, setDetail] = useState<PokemonDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      setLoading(true);
      try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
        if (!response.ok) throw new Error(`Failed to fetch ${name}`);
        const data: PokemonDetail = await response.json();
        setDetail(data);
      } catch (error) {
        console.error(`Error fetching detail for ${name}:`, error);
        setDetail(null);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [name]);

  if (loading) {
    return (
      <div className="bg-gray-200 rounded-lg p-4 animate-pulse">
        <div className="bg-gray-300 h-32 rounded mb-2"></div>
        <div className="bg-gray-300 h-6 rounded mb-2"></div>
        <div className="bg-gray-300 h-4 rounded"></div>
      </div>
    );
  }

  if (!detail) {
    return (
      <div className="bg-red-100 border border-red-400 rounded-lg p-4 text-red-700">
        Error loading {name}
      </div>
    );
  }

  return (
    <div
      onClick={() => onSelect(detail.name)}
      className={`cursor-pointer rounded-lg overflow-hidden shadow-md transition-all ${
        isSelected
          ? 'border-4 border-yellow-400 scale-105 shadow-lg'
          : 'border-2 border-transparent hover:shadow-lg hover:scale-102'
      } bg-white p-1`}
    >
      {/* Imagen */}
      {detail.sprites.front_default && (
        <img
          src={detail.sprites.front_default}
          alt={detail.name}
          className="w-full h-16 object-contain mb-0.5"
        />
      )}

      {/* Nombre */}
      <h3 className="text-xs font-bold capitalize text-gray-800 mb-0.5">
        {detail.name}
      </h3>

      {/* Tipos */}
      <div className="flex flex-wrap gap-0.5 justify-center mb-1">
        {detail.types.map((type) => (
          <span
            key={type.slot}
            className="bg-blue-500 text-white text-xs px-1 py-0.5 rounded capitalize"
          >
            {type.type.name}
          </span>
        ))}
      </div>


      {isSelected && (
        <div className="mt-4 text-left bg-gray-50 p-3 rounded">
          <h4 className="font-bold text-sm text-gray-800 mb-2">Stats Base:</h4>
          <div className="space-y-1">
            {detail.stats.slice(0, 6).map((stat) => (
              <div key={stat.stat.name} className="flex justify-between text-xs">
                <span className="capitalize font-medium text-gray-700">
                  {stat.stat.name}:
                </span>
                <span className="text-gray-900 font-bold">{stat.base_stat}</span>
              </div>
            ))}
          </div>
          <div className="mt-2 text-xs text-gray-600">
            Height: {(detail.height / 10).toFixed(1)}m | Weight:{' '}
            {(detail.weight / 10).toFixed(1)}kg
          </div>
        </div>
      )}
    </div>
  );
}

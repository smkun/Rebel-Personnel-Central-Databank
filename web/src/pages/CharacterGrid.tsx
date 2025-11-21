import { useEffect, useState } from 'react';
import type { Character, ApiResponse } from '@rpcd/types';
import { CharacterCard } from '../components/CharacterCard';
import { BaseLayout } from '../components/BaseLayout';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export function CharacterGrid() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCharacters() {
      try {
        const response = await fetch(`${API_URL}/api/characters`);
        const data: ApiResponse<Character[]> = await response.json();
        
        if (data.error) {
          setError(data.error);
        } else {
          setCharacters(data.data);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load characters');
      } finally {
        setLoading(false);
      }
    }

    fetchCharacters();
  }, []);

  if (loading) {
    return (
      <BaseLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-yellow-500 font-heading text-2xl">Loading personnel data...</div>
        </div>
      </BaseLayout>
    );
  }

  if (error) {
    return (
      <BaseLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-red-500 font-heading text-2xl">Error: {error}</div>
        </div>
      </BaseLayout>
    );
  }

  return (
    <BaseLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <p className="text-stone-400">
            <span className="text-yellow-500 font-heading">{characters.length}</span> personnel records found
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {characters.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      </div>
    </BaseLayout>
  );
}

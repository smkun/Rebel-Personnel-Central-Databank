import { useEffect, useState } from 'react';
import type { Character, ApiResponse } from '@rpcd/types';
import { CharacterCard } from '../components/CharacterCard';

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
      <div className="min-h-screen bg-stone-900 flex items-center justify-center">
        <div className="text-yellow-500 font-heading text-2xl">Loading personnel data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-stone-900 flex items-center justify-center">
        <div className="text-red-500 font-heading text-2xl">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-900 text-stone-100">
      {/* Header */}
      <header className="border-b-2 border-yellow-500 bg-stone-800 py-6">
        <div className="container mx-auto px-4">
          <h1 className="font-heading text-4xl text-yellow-500 mb-2">
            REBEL PERSONNEL CENTRAL DATABANK
          </h1>
          <p className="text-stone-400 font-mono text-sm">
            CLASSIFIED // ALLIANCE EYES ONLY
          </p>
        </div>
      </header>

      {/* Character Grid */}
      <main className="container mx-auto px-4 py-8">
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
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-yellow-500 bg-stone-800 py-4 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-stone-500 text-sm font-mono">
            Wings of Defiance // May the Force be with us
          </p>
        </div>
      </footer>
    </div>
  );
}

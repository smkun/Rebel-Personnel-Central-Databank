import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { Character, ApiResponse } from '@rpcd/types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export function CharacterDetail() {
  const { id } = useParams<{ id: string }>();
  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCharacter() {
      if (!id) return;
      
      try {
        const response = await fetch(`${API_URL}/api/characters/${id}`);
        const data: ApiResponse<Character> = await response.json();
        
        if (data.error) {
          setError(data.error);
        } else {
          setCharacter(data.data);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load character');
      } finally {
        setLoading(false);
      }
    }

    fetchCharacter();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-stone-900 flex items-center justify-center">
        <div className="text-yellow-500 font-heading text-2xl">Loading personnel data...</div>
      </div>
    );
  }

  if (error || !character) {
    return (
      <div className="min-h-screen bg-stone-900 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 font-heading text-2xl mb-4">
            {error || 'Character not found'}
          </div>
          <Link to="/" className="text-yellow-500 hover:text-yellow-400 underline">
            Return to Personnel Database
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-900 text-stone-100">
      {/* Header */}
      <header className="border-b-2 border-yellow-500 bg-stone-800 py-6">
        <div className="container mx-auto px-4">
          <Link to="/" className="text-yellow-500 hover:text-yellow-400 mb-2 inline-block">
            ← Back to Database
          </Link>
          <h1 className="font-heading text-4xl text-yellow-500">
            PERSONNEL FILE: {character.name}
          </h1>
        </div>
      </header>

      {/* Character Detail */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Image & Stats */}
          <div className="lg:col-span-1">
            <div className="bg-stone-800 border-2 border-yellow-500 rounded-lg overflow-hidden sticky top-4">
              <img
                src={character.imageUrl}
                alt={character.name}
                className="w-full aspect-square object-cover"
              />
              <div className="p-6 space-y-4">
                <div>
                  <div className="text-xs text-stone-500 uppercase tracking-wide mb-1">Species</div>
                  <div className="text-lg text-yellow-500 font-heading">{character.species}</div>
                </div>
                <div>
                  <div className="text-xs text-stone-500 uppercase tracking-wide mb-1">Affiliation</div>
                  <div className="text-lg text-yellow-500 font-heading">{character.affiliation}</div>
                </div>
                <div>
                  <div className="text-xs text-stone-500 uppercase tracking-wide mb-1">Status</div>
                  <div className="flex items-center gap-2">
                    <span className={`inline-block w-3 h-3 rounded-full ${
                      character.status === 'Active' ? 'bg-green-500' : 'bg-red-500'
                    }`}></span>
                    <span className="text-lg text-yellow-500 font-heading">{character.status}</span>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-stone-500 uppercase tracking-wide mb-1">File ID</div>
                  <div className="text-sm text-stone-400 font-mono">{character.id}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Backstory */}
          <div className="lg:col-span-2">
            <div className="bg-stone-800 border-2 border-yellow-500 rounded-lg p-6">
              <h2 className="font-heading text-2xl text-yellow-500 mb-4 flex items-center gap-2">
                <span className="text-red-500">■</span> CLASSIFIED DOSSIER
              </h2>
              <div className="prose prose-invert prose-stone max-w-none">
                <div className="text-stone-300 whitespace-pre-wrap leading-relaxed">
                  {character.backstory}
                </div>
              </div>
            </div>
          </div>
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

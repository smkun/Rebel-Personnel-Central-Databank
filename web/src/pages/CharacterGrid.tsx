import type { Character } from '@rpcd/types';
import { CharacterCard } from '../components/CharacterCard';
import { BaseLayout } from '../components/BaseLayout';
import charactersData from '../data/all-characters.json';

export function CharacterGrid() {
  const characters = charactersData as Character[];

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

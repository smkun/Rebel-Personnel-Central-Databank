import { Link } from 'react-router-dom';
import type { Character } from '@rpcd/types';

interface CharacterCardProps {
  character: Character;
}

export function CharacterCard({ character }: CharacterCardProps) {
  return (
    <Link to={`/character/${character.id}`} className="block">
      <div className="bg-stone-800 border-2 border-yellow-500 rounded-lg overflow-hidden hover:border-red-500 transition-colors duration-300 cursor-pointer group">
        {/* Character Image */}
        <div className="relative aspect-square overflow-hidden bg-stone-900">
          <img
            src={character.imageUrl}
            alt={character.name}
            className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute top-2 right-2 bg-stone-900/90 px-2 py-1 rounded text-xs font-mono text-yellow-500">
            {character.species}
          </div>
        </div>

        {/* Character Info */}
        <div className="p-4">
          <h3 className="font-heading text-xl text-yellow-500 mb-1">
            {character.name}
          </h3>
          <p className="text-sm text-stone-400 mb-2">{character.affiliation}</p>
          <div className="flex items-center gap-2">
            <span className={`inline-block w-2 h-2 rounded-full ${
              character.status === 'Active' ? 'bg-green-500' : 'bg-red-500'
            }`}></span>
            <span className="text-xs text-stone-500 uppercase tracking-wide">
              {character.status}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

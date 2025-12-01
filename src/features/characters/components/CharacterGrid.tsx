import { type Character } from '../../../types/rickandmorty.types';
import { CharacterCard } from './CharacterCard';

interface Props {
  characters: Character[];
}

export const CharacterGrid = ({ characters }: Props) => {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '24px',
        maxWidth: '1400px',
        margin: '0 auto',
      }}
    >
      {characters.map((character) => (
        <CharacterCard key={character.id} character={character} />
      ))}
    </div>
  );
};
import { Link } from 'react-router-dom';
import { type Character } from '../../../types/rickandmorty.types';

interface Props {
  character: Character;
}

export const CharacterCard = ({ character }: Props) => {
  return (
    <Link to={`/character/${character.id}`} style={{ textDecoration: 'none' }}>
      <div
        style={{
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          background: '#fff',
          transition: 'transform 0.2s, box-shadow 0.2s',
          cursor: 'pointer',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-8px)';
          e.currentTarget.style.boxShadow = '0 12px 20px rgba(0,0,0,0.3)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        }}
      >
        <img
          src={character.image}
          alt={character.name}
          style={{ width: '100%', height: '300px', objectFit: 'cover' }}
        />
        <div style={{ padding: '16px' }}>
          <h3 style={{ margin: '0 0 8px 0', fontSize: '1.4rem' }}>
            {character.name}
          </h3>
          <div style={{ display: 'flex', gap: '12px', fontSize: '0.9rem' }}>
            <span
              style={{
                color: character.status === 'Alive' ? '#55cc44' : character.status === 'Dead' ? '#d63d2e' : '#9e9e9e',
                fontWeight: 'bold',
              }}
            >
              ● {character.status}
            </span>
            <span>{character.species}</span>
            <span>{character.gender}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};
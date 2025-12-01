import { useParams, Link } from 'react-router-dom';
import { useCharacter } from '../../../api/queries/useCharacter';
import { useEpisodes } from '../../../api/queries/useEpisodes';
import { CircularProgress, Alert, Box, Typography, Chip } from '@mui/material'; // optional

export const CharacterDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: character, isLoading, isError } = useCharacter(id!);
  const episodeResults = useEpisodes(character?.episode || []);

  if (isLoading) return <div style={{ textAlign: 'center', padding: '100px' }}><CircularProgress /></div>;
  if (isError || !character) return <Alert severity="error">Character not found</Alert>;

  const episodes = episodeResults
    .filter((result) => result.isSuccess)
    .map((result) => result.data);

  return (
    <Box sx={{ maxWidth: 1000, mx: 'auto', p: 4 }}>
      <Link to="/" style={{ color: '#1976d2', marginBottom: '20px', display: 'inline-block' }}>
        ← Back to characters
      </Link>

      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', marginTop: '20px' }}>
        <img
          src={character.image}
          alt={character.name}
          style={{
            width: '350px',
            height: '350px',
            objectFit: 'cover',
            borderRadius: '16px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
          }}
        />

        <div style={{ flex: 1, minWidth: '300px' }}>
          <Typography variant="h3" component="h1" gutterBottom>
            {character.name}
          </Typography>

          <div style={{ marginBottom: '24px', lineHeight: '2rem' }}>
            <div><strong>Status:</strong> {character.status}</div>
            <div><strong>Species:</strong> {character.species}</div>
            <div><strong>Gender:</strong> {character.gender}</div>
            {character.type && <div><strong>Type:</strong> {character.type}</div>}
            <div><strong>Origin:</strong> {character.origin.name}</div>
            <div><strong>Location:</strong> {character.location.name}</div>
          </div>

          <Typography variant="h5" gutterBottom>
            Appears in {episodes.length} episode{episodes.length !== 1 ? 's' : ''}
          </Typography>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {episodes.map((ep) => (
              <Chip
                key={ep.id}
                label={`${ep.episode} - ${ep.name}`}
                variant="outlined"
                color="primary"
              />
            ))}
          </div>
        </div>
      </div>
    </Box>
  );
};
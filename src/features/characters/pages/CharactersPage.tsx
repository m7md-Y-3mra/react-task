import { useState, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { useCharacters } from '../../../api/queries/useCharacters';
import { CharacterGrid } from '../components/CharacterGrid';
import { CharacterSearch } from '../components/CharacterSearch';
import { CircularProgress, Alert, Box, Typography } from '@mui/material';

export const CharactersPage = () => {
  const [searchName, setSearchName] = useState('');

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useCharacters(searchName);

  const { ref: loadMoreRef, inView } = useInView({
    threshold: 0.1,
    delay: 100,
  });

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  const characters = data?.pages.flatMap(page => page.results) ?? [];

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f0f1e 0%, #16213e 100%)',
        color: '#e0e0e0',
        padding: '40px 20px',
      }}
    >
      <Box sx={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Header */}
        <Typography
          variant="h1"
          sx={{
            fontSize: { xs: '2.5rem', md: '4rem' },
            fontWeight: 800,
            textAlign: 'center',
            marginBottom: '40px',
            background: 'linear-gradient(90deg, #00ffea, #00b0ff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Rick and Morty Explorer
        </Typography>

        {/* Search Bar */}
        <CharacterSearch onSearch={setSearchName} />

        {/* Loading State */}
        {isLoading && (
          <Box sx={{ textAlign: 'center', py: 10 }}>
            <CircularProgress size={60} thickness={5} />
            <Typography sx={{ mt: 3, fontSize: '1.2rem' }}>
              Loading characters from the multiverse...
            </Typography>
          </Box>
        )}

        {/* Error State */}
        {isError && (
          <Alert severity="error" sx={{ mt: 4, maxWidth: 600, mx: 'auto' }}>
            Failed to load characters. Please try again.
          </Alert>
        )}

        {/* Characters Grid */}
        {!isLoading && !isError && (
          <>
            <Typography sx={{ textAlign: 'center', mb: 4, fontSize: '1.1rem', opacity: 0.8 }}>
              {characters.length} character{characters.length !== 1 ? 's' : ''} found
              {searchName && ` for "${searchName}"`}
            </Typography>

            <CharacterGrid characters={characters} />

            {/* Infinite Scroll Trigger */}
            {hasNextPage && (
              <Box
                ref={loadMoreRef}
                sx={{
                  height: 100,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  mt: 6,
                }}
              >
                {isFetchingNextPage ? (
                  <CircularProgress />
                ) : (
                  <Typography variant="body2" sx={{ opacity: 0.6 }}>
                    Scroll to load more...
                  </Typography>
                )}
              </Box>
            )}

            {!hasNextPage && characters.length > 0 && (
              <Typography sx={{ textAlign: 'center', mt: 8, opacity: 0.7 }}>
                You've seen all {characters.length} characters in the universe!
              </Typography>
            )}
          </>
        )}

        {/* Empty State */}
        {!isLoading && characters.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 10 }}>
            <Typography variant="h5" sx={{ mb: 2 }}>
              No characters found
            </Typography>
            <Typography>
              Try searching for "Rick", "Morty", "Summer", or "Birdperson"
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
};
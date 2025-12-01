import { useQueries } from '@tanstack/react-query';
import { api } from '../client';
import { type Episode } from '../../types/rickandmorty.types';

const fetchEpisode = async (url: string) => {
  const { data } = await api.get<Episode>(url);
  return data;
};

export const useEpisodes = (episodeUrls: string[]) => {
  return useQueries({
    queries: episodeUrls.map((url) => ({
      queryKey: ['episode', url],
      queryFn: () => fetchEpisode(url),
      staleTime: Infinity,
    })),
  });
};
import { useQuery } from '@tanstack/react-query';
import { api } from '../client';
import { type Character } from '../../types/rickandmorty.types';

export const useCharacter = (id: string) => {
  return useQuery({
    queryKey: ['character', id],
    queryFn: async () => {
      const { data } = await api.get<Character>(`/character/${id}`);
      return data;
    },
    enabled: !!id,
  });
};
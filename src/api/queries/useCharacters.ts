import { useInfiniteQuery } from '@tanstack/react-query';
import { api } from '../client';
import type { ApiResponse, Character } from '../../types/rickandmorty.types';
import type { InfiniteData } from '@tanstack/react-query';

const fetchCharacters = async ({ pageParam = 1, name = '' }) => {
  const { data } = await api.get<ApiResponse<Character>>('/character', {
    params: { page: pageParam, name },
  });
  return data;
};

export const useCharacters = (name: string = '') => {
  return useInfiniteQuery<
    ApiResponse<Character>,
    Error,
    InfiniteData<ApiResponse<Character>, number>,
    [string, string],
    number
  >({
    queryKey: ['characters', name],
    queryFn: ({ pageParam = 1 }) => fetchCharacters({ pageParam, name }),
    getNextPageParam: (lastPage) => {
      if (!lastPage.info.next) return undefined;
      const url = new URL(lastPage.info.next);
      const page = url.searchParams.get('page');
      return page ? Number(page) : undefined;
    },
    initialPageParam: 1,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
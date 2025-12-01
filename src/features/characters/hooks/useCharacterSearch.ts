import { useState, useEffect } from 'react';
import { debounce } from '../../../utils/debounce';

export const useCharacterSearch = (onSearch: (name: string) => void) => {
  const [searchTerm, setSearchTerm] = useState('');

  const debouncedSearch = debounce((term: string) => {
    onSearch(term);
  }, 500);

  useEffect(() => {
    debouncedSearch(searchTerm);
  }, [searchTerm, debouncedSearch]);

  return { searchTerm, setSearchTerm };
};
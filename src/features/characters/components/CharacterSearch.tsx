import { Input } from '@mui/material'; // or your own styled input
import { useCharacterSearch } from '../hooks/useCharacterSearch';

interface Props {
  onSearch: (name: string) => void;
}

export const CharacterSearch = ({ onSearch }: Props) => {
  const { searchTerm, setSearchTerm } = useCharacterSearch(onSearch);

  return (
    <Input
      placeholder="Search characters..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      fullWidth
      sx={{ mb: 4, maxWidth: 600, mx: 'auto', display: 'block', color: "white" }}
    />
  );
};
interface SearchBarProps {
  queryString: string
  onChange: (value: string) => void
}

function SearchBar({ queryString, onChange }: SearchBarProps) {
  return (
    <input
      type="text"
      value={queryString}
      onChange ={(e) => onChange(e.target.value)}
      placeholder="Search for places..."
    />
  );
}

export default SearchBar;

import "./SearchBar.css";

interface SearchBarProps {
  queryString: string
  onChange: (value: string) => void
}

function SearchBar({ queryString, onChange }: SearchBarProps) {
  return (
    <div className="search-bar">
      <input
        type="text"
        value={queryString}
        onChange ={(e) => onChange(e.target.value)}
        placeholder="Search for places..."
      />
      {queryString && (
        <button onClick={() => onChange('')}>x</button>
      )}
    </div>

  );
}

export default SearchBar;

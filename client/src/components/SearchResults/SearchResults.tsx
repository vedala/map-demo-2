import type { GeocodingResult } from "../../services/geocoding";
import "./SearchResults.css";

interface SearchResultsProps {
  results: GeocodingResult[]
  onSelectResult: (result: GeocodingResult) => void
}

function SearchResults({ results, onSelectResult }: SearchResultsProps) {
  if (results.length === 0) return null;

  return (
    <ul className="search-results">
      {results.map((result, index) => (
        <li
          key={index}
          className="search-result-item"
          onClick={() => onSelectResult(result)}
        >
          {result.display_name}
        </li>
      ))}
    </ul>
  );
}

export default SearchResults;

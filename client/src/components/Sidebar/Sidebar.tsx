import type { GeocodingResult } from "../../services/geocoding";
import "../SearchBar/SearchBar";
import SearchBar from "../SearchBar/SearchBar";
import SearchResults from "../SearchResults/SearchResults";
import "./Sidebar.css";

interface SidebarProps {
  queryString: string
  onQueryStringChange: (value: string) => void
  results: GeocodingResult[]
  onSelectResult: (result: GeocodingResult) => void
}

function Sidebar({ queryString, onQueryStringChange, results, onSelectResult }: SidebarProps) {

  return (
    <div className="sidebar">
      <h2>Maps Clone</h2>
      <SearchBar
        queryString={queryString}
        onChange={onQueryStringChange}
      />
      <SearchResults
        results={results}
        onSelectResult={onSelectResult}
      />
    </div>
  );
}

export default Sidebar;

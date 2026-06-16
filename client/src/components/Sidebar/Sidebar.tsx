import type { GeocodingResult } from "../../services/geocoding";
import "../SearchBar/SearchBar";
import SearchBar from "../SearchBar/SearchBar";
import SearchResults from "../SearchResults/SearchResults";
import Directions from "../Directions/Directions";
import RouteInfo from "../RouteInfo/RouteInfo";
import "./Sidebar.css";
import type { RouteResult } from "../../services/routing";

interface SidebarProps {
  queryString: string
  onQueryStringChange: (value: string) => void
  results: GeocodingResult[]
  onSelectResult: (result: GeocodingResult) => void
  origin: string
  destination: string
  onOriginChange: (value: string) => void
  onDestinationChange: (value: string) => void
  onGetDirections: () => void
  travelMode: string
  routeResult: RouteResult | null
  onClear: () => void
}

function Sidebar({ queryString, onQueryStringChange, results, onSelectResult, origin, destination, onOriginChange, onDestinationChange, onGetDirections, travelMode, routeResult, onClear }: SidebarProps) {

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
      <Directions
        origin={origin}
        destination={destination}
        onOriginChange={onOriginChange}
        onDestinationChange={onDestinationChange}
        onGetDirections={onGetDirections}
        travelMode={travelMode}
        onClear={onClear}
      />
      {routeResult && (
        <RouteInfo
          distance={routeResult.distance}
          duration={routeResult.duration}
        />
      )}
    </div>
  );
}

export default Sidebar;

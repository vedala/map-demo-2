import { useState, useRef } from "react";
import maplibregl from "maplibre-gl";
import Map from "./components/Map/Map";
import Sidebar from "./components/Sidebar/Sidebar";
import Controls from "./components/Controls/Controls";
import { useSearch } from "./hooks/useSearch";
import "./App.css";
import type { GeocodingResult } from "./services/geocoding";

function App() {
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markerRef = useRef<maplibregl.Marker | null>(null);

  const [queryString, setQueryString] = useState<string>("");
  const { results } = useSearch(queryString);

  const handleZoomIn = () => mapRef.current?.zoomIn();
  const handleZoomOut = () => mapRef.current?.zoomOut();
  const handleCenter = () => mapRef.current?.flyTo({ center: [0, 20], zoom: 2 });

  const handleSelectResult = (result: GeocodingResult) => {
    const lat = parseFloat(result.lat);
    const lon = parseFloat(result.lon);

    markerRef.current?.remove();

    markerRef.current = new maplibregl.Marker()
      .setLngLat([lon, lat])
      .addTo(mapRef.current!);

    mapRef.current?.flyTo({
      center: [lon, lat],
      zoom: 14,
    });

    setQueryString("");
  }

  return (
    <div className="app">
      <Map onMapReady={(map) => { mapRef.current = map}} />
      <Sidebar
        queryString={queryString}
        onQueryStringChange={setQueryString}
        results={results}
        onSelectResult={handleSelectResult}
      />
      <Controls
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onCenter={handleCenter}
      />
    </div>
  )
}

export default App;

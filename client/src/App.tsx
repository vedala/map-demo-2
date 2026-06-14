import { useState, useRef } from "react";
import Map from "./components/Map/Map";
import Sidebar from "./components/Sidebar/Sidebar";
import Controls from "./components/Controls/Controls";
import { useSearch } from "./hooks/useSearch";
import "./App.css";

function App() {
  const mapRef = useRef<maplibregl.Map | null>(null)
  const [queryString, setQueryString] = useState<string>("");
  const { results, loading } = useSearch(queryString);

  const handleZoomIn = () => mapRef.current?.zoomIn();
  const handleZoomOut = () => mapRef.current?.zoomOut();
  const handleCenter = () => mapRef.current?.flyTo({ center: [0, 20], zoom: 2 });

  return (
    <div className="app">
      <Map onMapReady={(map) => { mapRef.current = map}} />
      <Sidebar
        queryString={queryString}
        onQueryStringChange={setQueryString}
        results={results}
        loading={loading}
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

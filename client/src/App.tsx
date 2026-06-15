import { useState, useRef } from "react";
import maplibregl from "maplibre-gl";
import Map from "./components/Map/Map";
import Sidebar from "./components/Sidebar/Sidebar";
import Controls from "./components/Controls/Controls";
import { useSearch } from "./hooks/useSearch";
import "./App.css";
import type { GeocodingResult } from "./services/geocoding";
import { getRoute } from "./services/routing";

function App() {
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markerRef = useRef<maplibregl.Marker | null>(null);

  const [queryString, setQueryString] = useState<string>("");
  const { results } = useSearch(queryString);
  const [origin, setOrigin] = useState<string>("");
  const [destination, setDestination] = useState<string>("");
  const [routeResult, setRouteResult] = useState<RouteResult | null>(null);

  const travelMode = "driving";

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

  const handleGetDirections = async () => {
    if (!origin || !destination) return;

    try {
      const result = await getRoute(
        [parseFloat(origin.split(',')[1]), parseFloat(origin.split(',')[0])],
        [parseFloat(destination.split(',')[1]), parseFloat(destination.split(',')[0])],
        travelMode
      )

      if (result) {
        setRouteResult(result);
      }
    } catch (error) {
      console.error('Error getting directions:', (error as Error).message);
    }
  }

  return (
    <div className="app">
      <Map onMapReady={(map) => { mapRef.current = map}} />
      <Sidebar
        queryString={queryString}
        onQueryStringChange={setQueryString}
        results={results}
        onSelectResult={handleSelectResult}
        origin={origin}
        destination={destination}
        onOriginChange={setOrigin}
        onDestinationChange={setDestination}
        onGetDirections={handleGetDirections}
        travelMode={travelMode}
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

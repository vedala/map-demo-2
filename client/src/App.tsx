import { useState, useRef, useEffect } from "react";
import maplibregl from "maplibre-gl";
import Map from "./components/Map/Map";
import Sidebar from "./components/Sidebar/Sidebar";
import Controls from "./components/Controls/Controls";
import { useSearch } from "./hooks/useSearch";
import "./App.css";
import { searchPlaces, type GeocodingResult } from "./services/geocoding";
import { getRoute } from "./services/routing";
import type { RouteResult } from "./services/routing";

function App() {
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markerRef = useRef<maplibregl.Marker | null>(null);
  const originMarkerRef = useRef<maplibregl.Marker | null>(null);
  const destinationMarkerRef = useRef<maplibregl.Marker | null>(null);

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

      const [originResults, destinationResults] = await Promise.all([
        searchPlaces(origin),
        searchPlaces(destination),
      ]);

      if (!originResults.length || !destinationResults.length) {
        console.error("Could not find one or both locations");
        return;
      }

      const originLat = parseFloat(originResults[0].lat);
      const originLon = parseFloat(originResults[0].lon);
      const destLat = parseFloat(destinationResults[0].lat);
      const destLon = parseFloat(destinationResults[0].lon);

      const result = await getRoute(
        [originLon, originLat],
        [destLon, destLat],
        travelMode
      )

      if (result) {
        setRouteResult(result);

        originMarkerRef.current?.remove();
        destinationMarkerRef.current?.remove();

        originMarkerRef.current = new maplibregl.Marker({ color: "#00c853" })
          .setLngLat([originLon, originLat])
          .addTo(mapRef.current!);

        destinationMarkerRef.current = new maplibregl.Marker({ color: "#d50000" })
          .setLngLat([destLon, destLat])
          .addTo(mapRef.current!);
      }
    } catch (error) {
      console.error('Error getting directions:', (error as Error).message);
    }
  }

  const handleClearRoute = () => {
    setOrigin("");
    setDestination("");
    setRouteResult(null);

    originMarkerRef.current?.remove();
    originMarkerRef.current = null;
    destinationMarkerRef.current?.remove();
    destinationMarkerRef.current = null;

    const map = mapRef.current;
    if (map) {
      if (map.getLayer("route-layer")) map.removeLayer("route-layer");
      if (map.getSource("route-source")) map.removeSource("route-source");
    }
  }

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !routeResult) return;

    if (map.getLayer("route-layer")) {
      map.removeLayer("route-layer");
    }

    if (map.getSource("route-source")) {
      map.removeSource("route-source");
    }

    map.addSource("route-source", {
      type: "geojson",
      data: {
        type: "Feature",
        geometry: routeResult.geometry,
        properties: {},
      },
    });

    map.addLayer({
      id: "route-layer",
      type: "line",
      source: "route-source",
      layout: {
        "line-join": "round",
        "line-cap": "round",
      },
      paint: {
        "line-color": "#3a86ff",
        "line-width": 4,
      },
    });

    const coordinates = routeResult.geometry.coordinates as [number, number][];

    type LngLatTuple = [number, number];
    type BoundsTuple = [LngLatTuple, LngLatTuple];

    const bounds = coordinates.reduce(
      (acc, coord): BoundsTuple => {
        return [
          [Math.min(acc[0][0], coord[0]), Math.min(acc[0][1], coord[1])],
          [Math.max(acc[1][0], coord[0]), Math.max(acc[1][1], coord[1])],
        ]
      },
      [[Infinity, Infinity], [-Infinity, -Infinity]] as [[number, number], [number, number]]
    );

    map.fitBounds(bounds, {
      padding: {
        top: 80,
        bottom: 80,
        left: 460,
        right: 80,
      }
    });
  }, [routeResult]);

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
        routeResult={routeResult}
        onClear={handleClearRoute}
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

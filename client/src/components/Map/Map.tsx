import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import "./Map.css";

const MAPTILER_KEY = import.meta.env.VITE_MAPTILER_KEY;
const STYLE_URL = `https://api.maptiler.com/maps/dataviz/style.json?key=${MAPTILER_KEY}`;

interface MapProps {
  onMapReady: (map: maplibregl.Map) => void
}

function Map({ onMapReady }: MapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);

  useEffect(() => {
    if (!MAPTILER_KEY || !containerRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: STYLE_URL,
      center: [0, 20],
      zoom: 2,
      pitch: 0,
      bearing: 0,
    });

    mapRef.current = map;
    map.on('load', () => onMapReady(map));

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  if (!MAPTILER_KEY) {
    return (
      <div className="map-error">
        <p>Map failed to load: missing API key.</p>
        <p>
          Create <code>client/.env</code> with{" "}
          <code>VITE_MAPTILER_KEY=your_key</code> and restart the dev server.
        </p>
      </div>
    );
  }

  return <div ref={containerRef} className="map-container" />;
}

export default Map;

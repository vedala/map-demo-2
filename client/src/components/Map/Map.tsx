import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import "./Map.css";

const STYLE_URL = `${import.meta.env.VITE_WORKER_URL}/maps/dataviz/style.json`;

interface MapProps {
  onMapReady: (map: maplibregl.Map) => void
}

function Map({ onMapReady }: MapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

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

  return <div ref={containerRef} className="map-container" />;
}

export default Map;

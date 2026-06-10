import { useRef } from "react";
import Map from "./components/Map/Map";
import Sidebar from "./components/Sidebar/Sidebar";
import Controls from "./components/Controls/Controls";
import "./App.css";

function App() {
  const mapRef = useRef<maplibregl.Map | null>(null)

  const handleZoomIn = () => mapRef.current?.zoomIn();
  const handleZoomOut = () => mapRef.current?.zoomOut();
  const handleCenter = () => mapRef.current?.flyTo({ center: [0, 20], zoom: 2 });

  return (
    <div className="app">
      <Map onMapReady={(map) => { mapRef.current = map}} />
      <Sidebar />
      <Controls
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onCenter={handleCenter}
      />
    </div>
  )
}

export default App;

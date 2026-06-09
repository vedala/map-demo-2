import Map from "./components/Map/Map";
import Sidebar from "./components/Sidebar/Sidebar";
import Controls from "./components/Controls/Controls";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Map />
      <Sidebar />
      <Controls />
    </div>
  )
}

export default App;

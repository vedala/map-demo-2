import "./Directions.css";

interface DirectionsProps {
  origin: string
  destination: string
  onOriginChange: (value: string) => void
  onDestinationChange: (value: string) => void
  onGetDirections: () => void
  travelMode: string
  onClear: () => void
}

function Directions({
  origin,
  destination,
  onOriginChange,
  onDestinationChange,
  onGetDirections,
  onClear,
}: DirectionsProps) {
  return (
    <div className="directions">
      <input
        type="text"
        value={origin}
        onChange={(e) => onOriginChange(e.target.value)}
        placeholder="From"
      />
      <input
        type="text"
        value={destination}
        onChange={(e) => onDestinationChange(e.target.value)}
        placeholder="To"
      />
      <button onClick={onGetDirections}>Get Directions</button>
      <button className="clear-button" onClick={onClear}>Clear</button>
    </div>
  )
}

export default Directions;

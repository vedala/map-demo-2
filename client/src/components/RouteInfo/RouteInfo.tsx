import "./RouteInfo.css";

interface RouteInfoProps {
  distance: number
  duration: number
}

function formatDistance(meters: number): string {
  const km = meters / 1000;
  return `${km.toFixed(1)} km`;
}

function formatDuration(seconds: number): string {
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return remainingMinutes > 0
    ? `${hours} hr ${remainingMinutes} min`
    : `${hours} hr`;
}

export default function RouteInfo({ distance, duration }: RouteInfoProps) {
  return (
    <div className="route-info">
      <span>{formatDistance(distance)}</span>
      <span className="separtor">·</span>
      <span>{formatDuration(duration)}</span>
    </div>
  )
}

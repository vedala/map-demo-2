import "./RouteInfo.css";

interface RouteInfoProps {
  distance: number
  duration: number
}

function formatDistance(meters: number): string {
  const miles = meters / 1609.344;
  const rounded = parseFloat(miles.toFixed(1));
  return `${rounded} ${rounded === 1 ? 'mile' : 'miles'}`;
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

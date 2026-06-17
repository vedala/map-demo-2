import axios from "axios";
import type { LineString } from "geojson";

export interface RouteResult {
  geometry: LineString
  distance: number
  duration: number
}

export async function getRoute(
  origin: [number, number],
  destination: [number, number],
  mode: 'driving'
) : Promise<RouteResult | null> {
  const url = `https://router.project-osrm.org/route/v1/${mode}/${origin[0]},${origin[1]};${destination[0]},${destination[1]}?overview=full&geometries=geojson`;

  try {
    const response = await axios.get(url);
    const data = response.data;

    if (data.code !== 'Ok') {
      console.error('OSRM error:', data.code);
      return null;
    }

    const route = data.routes[0];
    return {
      geometry: route.geometry,
      distance: route.distance,
      duration: route.duration,
    };
  } catch (error) {
    console.error("Error fetching route:", (error as Error).message);
    return null;
  }
}

import axios from "axios";

export interface GeocodingResult {
  display_name: string
  lat: string
  lon: string
}

export async function searchPlaces(queryString: string): Promise<GeocodingResult[]> {
  const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&q=${encodeURIComponent(queryString)}`;
  let places;
  try {
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'maps-demo-2'
      }
    });
    places = response.data;
  } catch (error) {
    console.error(`Error in call to nominatim:`, (error as Error).message);
    places = [];
  }

console.log("places=", places);
  return places;
}

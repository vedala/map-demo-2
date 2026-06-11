import axios from "axios";

interface GeocodingResult {
  display_name: string
  lat: string
  lon: string
}

async function searchPlaces(queryString: string): Promise<GeocodingResult[]> {
  console.log("queryString=", queryString);
  const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&q=${encodeURIComponent(query)}`;
  let places;
  try {
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'maps-demo-2'
      }
    });
    console.log(response.data);
    places = response.data;
  } catch (error) {
    console.error(`Error in call to nominatim:`, error.message);
    places = [];
  }

  return places;
}

export default searchPlaces;

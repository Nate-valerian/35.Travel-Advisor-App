// // Change URLs to use your proxy:
// import axios from "axios";
// export const getPlacesData = async (type, sw, ne) => {
//   try {
//     const {
//       data: { data },
//     } = await axios.get(`/api/travel-advisor/${type}/list-in-boundary`, {
//       params: {
//         bl_latitude: sw.lat,
//         bl_longitude: sw.lng,
//         tr_longitude: ne.lng,
//         tr_latitude: ne.lat,
//       },
//     });
//     return data;
//   } catch (error) {
//     console.log("API Error:", error.message);
//     return []; // Return empty array instead of undefined
//   }
// };

// export const getWeatherData = async (lat, lng) => {
//   try {
//     const { data } = await axios.get("/api/weather/find", {
//       params: { lat, lon: lng },
//     });
//     return data;
//   } catch (error) {
//     console.log("Weather API Error:", error.message);
//     return { list: [] }; // Return empty object instead of undefined
//   }
// };

/* eslint-disable consistent-return */

import axios from 'axios';

export const getPlacesData = async (type, sw, ne) => {
  try {
    const { data: { data } } = await axios.get(`https://travel-advisor.p.rapidapi.com/${type}/list-in-boundary`, {
      params: {
        bl_latitude: sw.lat,
        bl_longitude: sw.lng,
        tr_longitude: ne.lng,
        tr_latitude: ne.lat,
      },
      headers: {
        'X-RapidAPI-Host': 'travel-advisor.p.rapidapi.com',
        'X-RapidAPI-Key': '9bbb604f6fmsh2e668933ded04d2p1dda3ejsnb8e28e1ab995',
      },
    });

    return data;
  } catch (error) {
    console.log(error);
  }
};

export const getWeatherData = async (lat, lng) => {
  try {
    if (lat && lng) {
      const { data } = await axios.get('https://community-open-weather-map.p.rapidapi.com/find', {
        params: { lat, lon: lng },
        headers: {
          'x-rapidapi-key': '9bbb604f6fmsh2e668933ded04d2p1dda3ejsnb8e28e1ab995',
          'x-rapidapi-host': 'community-open-weather-map.p.rapidapi.com',
        },
      });

      return data;
    }
  } catch (error) {
    console.log(error);
  }
};

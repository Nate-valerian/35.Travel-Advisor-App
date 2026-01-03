import { useState, useEffect } from "react";
import { Grid } from "@mui/material";

// import { getPlacesData, getWeatherData } from "./api/travelAdvisorAPI";
import Header from "./components/Header/Header";
import List from "./components/List/List";
import Map from "./components/Map/Map";

const App = () => {
  const [type, setType] = useState("restaurants");
  const [rating, setRating] = useState("");

  // FIX: Initialize with default coordinates
  const [coords, setCoords] = useState({ lat: 40.7128, lng: -74.006 }); // New York
  const [bounds, setBounds] = useState(null);

  const [weatherData, setWeatherData] = useState({ list: [] }); // Initialize with empty list
  const [filteredPlaces, setFilteredPlaces] = useState([]);
  const [places, setPlaces] = useState([]); // Initialize as empty array

  const [autocomplete, setAutocomplete] = useState(null);
  const [childClicked, setChildClicked] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      ({ coords: { latitude, longitude } }) => {
        setCoords({ lat: latitude, lng: longitude });
      },
      (error) => {
        console.log("Geolocation failed, using default:", error);
        // Default coordinates already set
      }
    );
  }, []);

  useEffect(() => {
    // FIX: Add null check for places
    if (places && Array.isArray(places)) {
      const filtered = places.filter((place) => Number(place.rating) > rating);
      setFilteredPlaces(filtered);
    }
  }, [places, rating]);

  useEffect(() => {
    if (bounds) {
      setIsLoading(true);

      // Use sample data instead of API calls
      setTimeout(() => {
        const samplePlaces = [
          {
            name: "Pizza Palace",
            rating: 4.5,
            num_reviews: 150,
            price_level: "$$",
            ranking: "#1 of 200",
            latitude: 40.7128,
            longitude: -74.006,
            photo: {
              images: { large: { url: "https://via.placeholder.com/300" } },
            },
            cuisine: [{ name: "Italian" }, { name: "Pizza" }],
            address: "123 Broadway, NYC",
            phone: "+1 555-1234",
          },
          {
            name: "Burger Hub",
            rating: 4.2,
            num_reviews: 89,
            price_level: "$",
            ranking: "#5 of 200",
            latitude: 40.7145,
            longitude: -74.0082,
            photo: {
              images: { large: { url: "https://via.placeholder.com/300" } },
            },
            cuisine: [{ name: "American" }, { name: "Burgers" }],
            address: "456 Park Ave, NYC",
            phone: "+1 555-5678",
          },
        ];

        setPlaces(samplePlaces);
        setWeatherData({
          list: [
            {
              coord: { lat: 40.7128, lon: -74.006 },
              weather: [{ icon: "01d", description: "Sunny" }],
            },
          ],
        });
        setIsLoading(false);
      }, 1000);
    }
  }, [bounds, type]);

  const onLoad = (autoC) => setAutocomplete(autoC);

  const onPlaceChanged = () => {
    if (autocomplete) {
      const place = autocomplete.getPlace();
      if (place && place.geometry && place.geometry.location) {
        const lat = place.geometry.location.lat();
        const lng = place.geometry.location.lng();
        setCoords({ lat, lng });
      }
    }
  };

  return (
    <>
      <Header onPlaceChanged={onPlaceChanged} onLoad={onLoad} />
      {/* FIX: MUI Grid v2 syntax */}
      <Grid container spacing={3} style={{ width: "100%", margin: 0 }}>
        <Grid size={{ xs: 12, md: 4 }}>
          <List
            isLoading={isLoading}
            childClicked={childClicked}
            places={filteredPlaces.length ? filteredPlaces : places}
            type={type}
            setType={setType}
            rating={rating}
            setRating={setRating}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 8 }} style={{ height: "85vh" }}>
          <Map
            setChildClicked={setChildClicked}
            setBounds={setBounds}
            setCoords={setCoords}
            coords={coords}
            places={filteredPlaces.length ? filteredPlaces : places}
            weatherData={weatherData}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default App;

// import { useState, useEffect } from "react";
// import { Grid } from "@mui/material"; // Only Grid, no ThemeProvider or CssBaseline

// import { getPlacesData, getWeatherData } from "./api/travelAdvisorAPI";
// import Header from "./components/Header/Header";
// import List from "./components/List/List";
// import Map from "./components/Map/Map";

// const App = () => {
//   const [type, setType] = useState("restaurants");
//   const [rating, setRating] = useState("");

//   const [coords, setCoords] = useState({});
//   const [bounds, setBounds] = useState(null);

//   const [weatherData, setWeatherData] = useState([]);
//   const [filteredPlaces, setFilteredPlaces] = useState([]);
//   const [places, setPlaces] = useState([]);

//   const [autocomplete, setAutocomplete] = useState(null);
//   const [childClicked, setChildClicked] = useState(null);
//   const [isLoading, setIsLoading] = useState(false);

//   useEffect(() => {
//     navigator.geolocation.getCurrentPosition(
//       ({ coords: { latitude, longitude } }) => {
//         setCoords({ lat: latitude, lng: longitude });
//       },
//       (error) => {
//         console.log("Geolocation failed, using default:", error);
//       }
//     );
//     navigator.geolocation.getCurrentPosition(
//       ({ coords: { latitude, longitude } }) => {
//         setCoords({ lat: latitude, lng: longitude });
//       },
//       // Add error callback with fallback coordinates
//       () => {
//         console.log("Geolocation failed, using default coordinates");
//         setCoords({ lat: 40.7128, lng: -74.006 }); // New York
//       }
//     );
//   }, []);

//   useEffect(() => {
//     const filtered = places.filter((place) => Number(place.rating) > rating);
//     setFilteredPlaces(filtered);
//   }, [places, rating]);

//   useEffect(() => {
//     if (bounds) {
//       setIsLoading(true);

//       getWeatherData(coords.lat, coords.lng).then((data) =>
//         setWeatherData(data)
//       );

//       getPlacesData(type, bounds.sw, bounds.ne).then((data) => {
//         setPlaces(data.filter((place) => place.name && place.num_reviews > 0));
//         setFilteredPlaces([]);
//         setRating("");
//         setIsLoading(false);
//       });
//     }
//   }, [bounds, coords.lat, coords.lng, type]);

//   const onLoad = (autoC) => setAutocomplete(autoC);

//   const onPlaceChanged = () => {
//     const lat = autocomplete.getPlace().geometry.location.lat();
//     const lng = autocomplete.getPlace().geometry.location.lng();
//     setCoords({ lat, lng });
//   };

//   return (
//     <>
//       <Header onPlaceChanged={onPlaceChanged} onLoad={onLoad} />
//       <Grid container spacing={3} style={{ width: "100%", margin: 0 }}>
//         <Grid item xs={12} md={4}>
//           <List
//             isLoading={isLoading}
//             childClicked={childClicked}
//             places={filteredPlaces.length ? filteredPlaces : places}
//             type={type}
//             setType={setType}
//             rating={rating}
//             setRating={setRating}
//           />
//         </Grid>
//         <Grid item xs={12} md={8} style={{ height: "85vh" }}>
//           <Map
//             setChildClicked={setChildClicked}
//             setBounds={setBounds}
//             setCoords={setCoords}
//             coords={coords}
//             places={filteredPlaces.length ? filteredPlaces : places}
//             weatherData={weatherData}
//           />
//         </Grid>
//       </Grid>
//     </>
//   );
// };

// export default App;

import { styled } from "@mui/material/styles";

export const MapContainer = styled("div")({
  height: "85vh",
  width: "100%",
});

export const MarkerContainer = styled("div")({
  position: "absolute",
  transform: "translate(-50%, -50%)",
  "&:hover": { zIndex: 1 },
});

export const Paper = styled("div")(({ theme }) => ({
  padding: "10px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  width: "100px",
}));

export const Pointer = styled("img")({
  cursor: "pointer",
});

// import { makeStyles } from "@mui/styles";

// export default makeStyles(() => ({
//   paper: {
//     padding: "10px",
//     display: "flex",
//     flexDirection: "column",
//     justifyContent: "center",
//     width: "100px",
//   },
//   mapContainer: {
//     height: "85vh",
//     width: "100%",
//   },
//   markerContainer: {
//     position: "absolute",
//     transform: "translate(-50%, -50%)",
//     zIndex: 1,
//     "&:hover": { zIndex: 2 },
//   },
//   pointer: {
//     cursor: "pointer",
//   },
// }));

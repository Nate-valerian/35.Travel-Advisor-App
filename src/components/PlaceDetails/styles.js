import { styled } from "@mui/material/styles";

export const Chip = styled("div")(({ theme }) => ({
  margin: "5px 5px 5px 0",
}));

export const Subtitle = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  marginTop: "10px",
}));

export const Spacing = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
}));

// import { makeStyles } from "@mui/styles";

// export default makeStyles(() => ({
//   chip: {
//     margin: "5px 5px 5px 0",
//   },
//   subtitle: {
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "space-between",
//     marginTop: "10px",
//   },
//   spacing: {
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "space-between",
//   },
// }));

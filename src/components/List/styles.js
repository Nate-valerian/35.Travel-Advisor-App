import { styled } from "@mui/material/styles";

export const Container = styled("div")(({ theme }) => ({
  padding: theme.spacing(2),
  height: "85vh",
  overflow: "auto",
}));

export const LoadingContainer = styled("div")({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "600px",
});

export const FormControl = styled("div")(({ theme }) => ({
  margin: theme.spacing(1),
  minWidth: 120,
  marginBottom: "30px",
}));

export const ListContainer = styled("div")(({ theme }) => ({
  height: "75vh",
  overflow: "auto",
}));

// import { styled } from "@mui/material/styles";
// import { makeStyles } from "@mui/styles";

// export default makeStyles((theme) => ({
//   formControl: {
//     margin: theme.spacing(1),
//     minWidth: 120,
//     marginBottom: "30px",
//   },
//   selectEmpty: {
//     marginTop: theme.spacing(2),
//   },
//   loading: {
//     height: "600px",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   container: {
//     padding: "25px",
//   },
//   marginBottom: {
//     marginBottom: "30px",
//   },
//   list: {
//     height: "75vh",
//     overflow: "auto",
//   },
// }));

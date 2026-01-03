import React from "react";
import { Autocomplete } from "@react-google-maps/api";
import { AppBar, Toolbar, Typography, Box } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { Search, SearchIconWrapper, StyledInputBase } from "./styles";

const Header = ({ onPlaceChanged, onLoad }) => {
  return (
    <AppBar position="static">
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h5" sx={{ display: { xs: "none", sm: "block" } }}>
          Travel Advisor
        </Typography>
        <Box display="flex" alignItems="center">
          <Typography
            variant="h6"
            sx={{ mr: 2, display: { xs: "none", sm: "block" } }}
          >
            Explore new places
          </Typography>
          <Autocomplete onLoad={onLoad} onPlaceChanged={onPlaceChanged}>
            <Search>
              <SearchIconWrapper>
                <SearchIcon />
              </SearchIconWrapper>
              <StyledInputBase placeholder="Search…" />
            </Search>
          </Autocomplete>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;

// import React from "react";
// import { Autocomplete } from "@react-google-maps/api";
// import { AppBar, Toolbar, Typography, InputBase, Box } from "@mui/material"; // Changed from '@material-ui/core'
// import SearchIcon from "@mui/icons-material/Search"; // Changed from '@material-ui/icons/Search'

// import useStyles from "./styles.js";

// const Header = ({ onPlaceChanged, onLoad }) => {
//   const classes = useStyles();

//   return (
//     <AppBar position="static">
//       <Toolbar className={classes.toolbar}>
//         <Typography variant="h5" className={classes.title}>
//           Travel Advisor
//         </Typography>
//         <Box display="flex">
//           <Typography variant="h6" className={classes.title}>
//             Explore new places
//           </Typography>
//           <Autocomplete onLoad={onLoad} onPlaceChanged={onPlaceChanged}>
//             <div className={classes.search}>
//               <div className={classes.searchIcon}>
//                 <SearchIcon />
//               </div>
//               <InputBase
//                 placeholder="Search…"
//                 classes={{ root: classes.inputRoot, input: classes.inputInput }}
//               />
//             </div>
//           </Autocomplete>
//         </Box>
//       </Toolbar>
//     </AppBar>
//   );
// };

// export default Header;

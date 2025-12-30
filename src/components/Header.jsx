import { NavLink, useLocation } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";

export default function Header() {
  const location = useLocation();

  const navButtonSx = {
    mr: 1,
    textTransform: "none",
    fontWeight: 400,
    borderBottom: "2px solid transparent",
    borderRadius: 0,

    "&.active": {
      fontWeight: 700,
      borderBottom: "2px solid #fff",
    },
  };

  return (
    <AppBar position="static">
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Box>
          <Button
            component={NavLink}
            to="/"
            end
            color="inherit"
            sx={navButtonSx}
          >
            Home
          </Button>

          <Button
            component={NavLink}
            to="/courses"
            color="inherit"
            sx={navButtonSx}
          >
            Courses
          </Button>

          <Button
            component={NavLink}
            to="/profile"
            color="inherit"
            sx={navButtonSx}
          >
            Profile
          </Button>
        </Box>

        <Typography variant="body2" sx={{ opacity: 0.85 }}>
          Current route: {location.pathname}
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

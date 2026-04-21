import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  IconButton,
} from "@mui/material";

import { NavLink, Outlet } from "react-router-dom";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";

import { useContext } from "react";
import { ThemeContext } from "../main"; // ✅ import context

const RootLayout = () => {
  const { mode, toggleTheme } = useContext(ThemeContext);

  const navButtonStyles = {
    textTransform: "none",
    px: 2,
    borderRadius: 2,
    "&.active": {
      backgroundColor: "primary.main",
      fontWeight: 700,
    },
    "&:hover": {
      backgroundColor: "primary.main",
    },
  };

  return (
    <>
      <AppBar position="sticky" sx={{ backgroundColor: "secondary.main" }}>
        <Toolbar>
          <Typography
            component={NavLink}
            to="/"
            sx={{
              flexGrow: 1,
              textDecoration: "none",
              color: "inherit",
              fontWeight: 700,
            }}
            variant="h6"
          >
            React Concepts
          </Typography>

          <Button
            component={NavLink}
            to="/"
            color="inherit"
            sx={navButtonStyles}
            startIcon={<HomeRoundedIcon />}
          >
            Home
          </Button>

          <Button
            component={NavLink}
            to="/hooks"
            color="inherit"
            sx={navButtonStyles}
          >
            Hooks
          </Button>

          <Button
            component={NavLink}
            to="/form"
            color="inherit"
            sx={navButtonStyles}
          >
            Form
          </Button>

          {/* 🔥 Theme Toggle Button */}
          <IconButton color="inherit" onClick={toggleTheme}>
            {mode === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
        </Toolbar>
      </AppBar>

      <Box sx={{ p: 3 }}>
        <Outlet />
      </Box>
    </>
  );
};

export default RootLayout;

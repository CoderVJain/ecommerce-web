// import {
//   Box,
//   CssBaseline,
//   Drawer,
//   List,
//   ListItem,
//   ListItemButton,
//   ListItemIcon,
//   ListItemText,
//   Toolbar,
//   // useMediaQuery,
//   // useTheme,
// } from "@mui/material";
// import React from "react";
// import { Route, Routes, useNavigate } from "react-router-dom";
// import MailIcon from "@mui/icons-material/Mail";
// import InboxIcon from "@mui/icons-material/Inbox";
// import DashboardIcon from "@mui/icons-material/Dashboard";
// import InventoryIcon from "@mui/icons-material/Inventory";
// import GroupsIcon from "@mui/icons-material/Groups";
// import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
// import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
// import AccountCircleIcon from "@mui/icons-material/AccountCircle";
// import DashBoard from "./components/DashBoard";
// import ProductsTable from "./components/ProductsTable";
// import CustomersTable from "./components/CustomersTable";
// import OrdersTable from "./components/OrdersTable";
// import CreateProductForm from "./components/CreateProductForm";

// const menu = [
//   { name: "Dashboard", path: "/admin", icon: <DashboardIcon /> },
//   { name: "Products", path: "/admin/products", icon: <InventoryIcon /> },
//   { name: "Customers", path: "/admin/customers", icon: <GroupsIcon /> },
//   { name: "Orders", path: "/admin/orders", icon: <ShoppingCartIcon /> },
//   {
//     name: "AddProduct",
//     path: "/admin/product/create",
//     icon: <AddShoppingCartIcon />,
//   },
// ];

// const Admin = () => {
//   // const theme = useTheme();
//   const navigate = useNavigate();
//   // const isLargeScreen = useMediaQuery(theme.breakpoints.up("lg"));
//   // const [isSideBar, setSideBar] = useState(false);

//   const drawer = (
//     <Box
//       sx={{
//         overflow: "auto",
//         display: "flex",
//         flexDirection: "column",
//         justifyContent: "space-between",
//         height: "100%",
//       }}
//     >
//       {/* {isLargeScreen && <Toolbar />} */}
//       <List>
//         {menu.map((item) => (
//           <ListItem
//             key={item.name}
//             disablePadding
//             onClick={() => navigate(item.path)}
//           >
//             <ListItemButton>
//               <ListItemIcon>{item.icon}</ListItemIcon>
//               <ListItemText>{item.name}</ListItemText>
//             </ListItemButton>
//           </ListItem>
//         ))}
//       </List>
//       <List>
//         <ListItem disablePadding>
//           <ListItemButton>
//             <ListItemIcon>
//               <AccountCircleIcon />
//             </ListItemIcon>
//             <ListItemText>Account</ListItemText>
//           </ListItemButton>
//         </ListItem>
//       </List>
//     </Box>
//   );

//   return (
//     <div>
//       <div className="flex h-full w-[20rem]">
//         <CssBaseline />
//         <div
         
//         >
//           {drawer}
//         </div>

//         <Box>
//           <Routes>
//             <Route path="/" element={<DashBoard/>} />
//             <Route path="/products" element={<ProductsTable/>} />
//             <Route path="/customers" element={<CustomersTable/>} />    
//             <Route path="/orders" element={<OrdersTable/>} />
//             <Route path="/product/create" element={<CreateProductForm/>} />
//           </Routes>
//         </Box>
//       </div>
//     </div>
//   );
// };

// export default Admin;

import React, { useState, useMemo } from "react";
import {
  Box,
  CssBaseline,
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  useTheme,
  useMediaQuery,
  Switch,
  FormControlLabel,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  Inventory as InventoryIcon,
  Groups as GroupsIcon,
  ShoppingCart as ShoppingCartIcon,
  AddShoppingCart as AddShoppingCartIcon,
  AccountCircle as AccountCircleIcon,
  DarkMode as DarkModeIcon,
  LightMode as LightModeIcon,
} from "@mui/icons-material";
import { Route, Routes, useNavigate } from "react-router-dom";
import { createTheme, ThemeProvider } from "@mui/material/styles";

import DashBoard from "./components/DashBoard";
import ProductsTable from "./components/ProductsTable";
import CustomersTable from "./components/CustomersTable";
import OrdersTable from "./components/OrdersTable";
import CreateProductForm from "./components/CreateProductForm";
import InactiveProductsTable from "./components/InactiveProductsTable";

// Responsive drawer width
const drawerWidth = {
  xs: 200,
  sm: 220,
  md: 240,
  lg: 260,
  xl: 280,
};

const menu = [
  { name: "Dashboard", path: "/admin", icon: <DashboardIcon /> },
  { name: "Products", path: "/admin/products", icon: <InventoryIcon /> },
  { name: "Customers", path: "/admin/customers", icon: <GroupsIcon /> },
  { name: "Orders", path: "/admin/orders", icon: <ShoppingCartIcon /> },
  { name: "Add Product", path: "/admin/product/create", icon: <AddShoppingCartIcon /> },
];

const Admin = () => {
  // Theme toggle
  const [mode, setMode] = useState("light");
  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          background: {
            default: mode === "light" ? "#fafafa" : "#121212",
            paper: mode === "light" ? "#fff" : "#1e1e1e",
          },
        },
        typography: {
          fontFamily: "'Poppins', sans-serif",
        },
      }),
    [mode]
  );

  const muiTheme = useTheme();
  const isLargeScreen = useMediaQuery(muiTheme.breakpoints.up("lg"));
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);
  const handleThemeToggle = () => setMode(mode === "light" ? "dark" : "light");

  const drawer = (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <Box>
        <Toolbar>
          <Typography variant="h6" noWrap>
            Admin Panel
          </Typography>
        </Toolbar>
        <List>
          {menu.map((item) => (
            <ListItem
              key={item.name}
              disablePadding
              onClick={() => {
                navigate(item.path);
                if (!isLargeScreen) setMobileOpen(false);
              }}
            >
              <ListItemButton>
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.name} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>

      <Box>
        <FormControlLabel
          control={
            <Switch
              checked={mode === "dark"}
              onChange={handleThemeToggle}
              color="primary"
            />
          }
          label={
            mode === "light" ? (
              <Box display="flex" alignItems="center">
                <DarkModeIcon fontSize="small" sx={{ mr: 0.5 }} /> Dark
              </Box>
            ) : (
              <Box display="flex" alignItems="center">
                <LightModeIcon fontSize="small" sx={{ mr: 0.5 }} /> Light
              </Box>
            )
          }
          sx={{ ml: 2 }}
        />

        <List>
          <ListItem disablePadding>
            <ListItemButton>
              <ListItemIcon>
                <AccountCircleIcon />
              </ListItemIcon>
              <ListItemText primary="Account" />
            </ListItemButton>
          </ListItem>
        </List>
      </Box>
    </Box>
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          display: "flex",
          minHeight: "100vh",
          width: "100%",
          backgroundColor: theme.palette.background.default,
          color: theme.palette.text.primary,
        }}
      >
        {/* AppBar for Mobile */}
        {!isLargeScreen && (
          <AppBar
            position="fixed"
            sx={{
              zIndex: theme.zIndex.drawer + 1,
              backgroundColor: theme.palette.primary.main,
            }}
          >
            <Toolbar>
              <IconButton
                color="inherit"
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ mr: 2 }}
              >
                <MenuIcon />
              </IconButton>
              <Typography variant="h6" noWrap component="div">
                Admin Panel
              </Typography>
            </Toolbar>
          </AppBar>
        )}

        {/* Drawer */}
        <Box
          component="nav"
          sx={{
            width: { lg: drawerWidth.lg },
            flexShrink: { lg: 0 },
          }}
        >
          {/* Mobile Drawer */}
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{ keepMounted: true }}
            sx={{
              display: { xs: "block", lg: "none" },
              "& .MuiDrawer-paper": {
                boxSizing: "border-box",
                width: { xs: drawerWidth.xs, sm: drawerWidth.sm },
                backgroundColor: theme.palette.background.paper,
              },
            }}
          >
            {drawer}
          </Drawer>

          {/* Permanent Drawer */}
          <Drawer
            variant="permanent"
            sx={{
              display: { xs: "none", lg: "block" },
              "& .MuiDrawer-paper": {
                boxSizing: "border-box",
                width: {
                  lg: drawerWidth.lg,
                  xl: drawerWidth.xl,
                },
                transition: "width 0.3s ease-in-out",
                backgroundColor: theme.palette.background.paper,
              },
            }}
            open
          >
            {drawer}
          </Drawer>
        </Box>

        {/* Main Content */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            width: {
              xs: "100%",
              sm: `calc(100% - ${drawerWidth.sm}px)`,
              md: `calc(100% - ${drawerWidth.md}px)`,
              lg: `calc(100% - ${drawerWidth.lg}px)`,
              xl: `calc(100% - ${drawerWidth.xl}px)`,
            },
            p: { xs: 2, sm: 3, md: 4, lg: 5, xl: 6 },
            mt: { xs: 7, lg: 0 },
            overflowY: "auto",
            transition: "all 0.3s ease-in-out",
          }}
        >
          <Box
            sx={{
              maxWidth: "1400px",
              mx: "auto",
              width: "100%",
              minHeight: "calc(100vh - 64px)",
            }}
          >
            <Routes>
              <Route path="/" element={<DashBoard />} />
              <Route path="/products" element={<ProductsTable />} />
              <Route path="/inactive-products" element={<InactiveProductsTable />} />
              <Route path="/customers" element={<CustomersTable />} />
              <Route path="/orders" element={<OrdersTable />} />
              <Route path="/product/create" element={<CreateProductForm />} />
            </Routes>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default Admin;

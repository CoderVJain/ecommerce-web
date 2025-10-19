// import React, { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import {confirmOrder, deliverOrder, getAllOrders, shipOrder } from "../../State/Admin/Order/orderSlice";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Avatar,
//   Button,
//   Card,
//   CardHeader,
//   Typography,
//   Box,
//   Chip,
// } from "@mui/material";

// import Menu from "@mui/material/Menu";
// import MenuItem from "@mui/material/MenuItem";

// const OrdersTable = () => {
//   const dispatch = useDispatch();

//   const { orders } = useSelector((store) => store.adminOrder);
//   const [anchorEl, setAnchorEl] = React.useState(null);
//   const open = Boolean(anchorEl);
//   const handleClick = (event) => {
//     setAnchorEl(event.currentTarget);
//   };
//   const handleClose = () => {
//     setAnchorEl(null);
//   };
//   useEffect(() => {
//     dispatch(getAllOrders());
//   }, []);

//   const handleConfirmedOrder = (orderId) => {
//     dispatch(confirmOrder(orderId));
//     handleClose();
//   }

//   const handleShipedOrder = (orderId) => {
//     dispatch(shipOrder(orderId));
//     handleClose();
//   }

//   const handleDeliverOrder = (orderId) => {
//     dispatch(deliverOrder(orderId));
//     handleClose();
//   }

//   // const handleCancelOrder = (orderId) => {
//   //   dispatch(cancelOrder(orderId));
//   // }

//   console.log(orders);
//   return (
//     <Box
//       sx={{
//         p: { xs: 2, sm: 4 },
//         bgcolor: "#f9fafc",
//         minHeight: "100vh",
//         display: "flex",
//         justifyContent: "center",
//       }}
//     >
//       <Card
//         sx={{
//           width: "100%",
//           maxWidth: 1200,
//           borderRadius: 3,
//           boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
//           overflow: "hidden",
//         }}
//       >
//         <CardHeader
//           title={
//             <Typography
//               variant="h6"
//               sx={{
//                 fontWeight: 600,
//                 color: "#333",
//                 textAlign: "center",
//                 letterSpacing: 0.3,
//               }}
//             >
//               Orders
//             </Typography>
//           }
//           sx={{
//             background: "#f5f6f8",
//             borderBottom: "1px solid #e0e0e0",
//             py: 1.5,
//           }}
//         />

//         <TableContainer
//           component={Paper}
//           sx={{
//             borderRadius: 0,
//             overflowX: "auto", // ✅ Keeps horizontal scroll
//             "&::-webkit-scrollbar": { height: 8 },
//             "&::-webkit-scrollbar-thumb": {
//               backgroundColor: "#ccc",
//               borderRadius: 4,
//             },
//             "&::-webkit-scrollbar-thumb:hover": {
//               backgroundColor: "#999",
//             },
//           }}
//         >
//           <Table
//             sx={{
//               minWidth: 700,
//               "@media (max-width: 768px)": {
//                 minWidth: 600, // makes table horizontally scrollable on small screens
//               },
//             }}
//             aria-label="responsive scrollable table"
//           >
//             <TableHead sx={{ bgcolor: "#fafafa" }}>
//               <TableRow>
//                 <TableCell sx={{ fontWeight: 600 }}>Image</TableCell>
//                 <TableCell sx={{ fontWeight: 600 }}>Title</TableCell>
//                 <TableCell sx={{ fontWeight: 600 }}>OrderId</TableCell>
//                 <TableCell sx={{ fontWeight: 600 }}>Price</TableCell>
//                 <TableCell sx={{ fontWeight: 600 }}>Order Date</TableCell>
//                 <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
//                 <TableCell sx={{ fontWeight: 600 }}>Update</TableCell>
//                 <TableCell sx={{ fontWeight: 600 }}>Delete</TableCell>
//               </TableRow>
//             </TableHead>

//             <TableBody>
//               {orders?.length ? (
//                 orders.map((item) => (
//                   <TableRow
//                     key={item.id}
//                     hover
//                     sx={{
//                       transition: "0.2s",
//                       "&:hover": { backgroundColor: "#f9f9f9" },
//                     }}
//                   >
//                     <TableCell align="left">
//                       <Box
//                         sx={{ display: "flex", alignItems: "center", gap: 1 }}
//                       >
//                         {item.orderItems.map((orderItem) => (
//                           <Avatar
//                             src={orderItem.product.imageUrl}
//                             alt={orderItem.product.title}
//                             sx={{ width: 45, height: 45 }}
//                           />
//                         ))}
//                       </Box>
//                     </TableCell>
//                     <TableCell sx={{ whiteSpace: "nowrap" }}>
//                       {item.orderItems.map((orderItem) => (
//                         <p>{orderItem.product.title}</p>
//                       ))}
//                     </TableCell>
//                     <TableCell>{item.id}</TableCell>
//                     <TableCell>₹{item.totalPrice}</TableCell>
//                     <TableCell>
//                       {new Date(item.orderDate).toLocaleString("en-IN", {
//                         dateStyle: "medium",
//                       })}
//                     </TableCell>
//                     <TableCell>
//                       <Chip
//                         label={item.orderStatus}
//                         size="small"
//                         sx={{
//                           fontWeight: 500,
//                           color: "#fff",
//                           backgroundColor:
//                             item.orderStatus === "PENDING"
//                               ? "#ff9800" // orange
//                               : item.orderStatus === "PLACED"
//                               ? "#03a9f4" // light blue
//                               : item.orderStatus === "CONFIRMED"
//                               ? "#4caf50" // green
//                               : item.orderStatus === "Shipped"
//                               ? "#2196f3" // blue
//                               : item.orderStatus === "Delivered"
//                               ? "#9c27b0" // purple
//                               : item.orderStatus === "Cancelled"
//                               ? "#f44336" // red
//                               : "#9e9e9e", // gray for any other status
//                         }}
//                       />
//                     </TableCell>
//                     <TableCell>
//                       <Button
//                         id={`status-button-${item.id}`}
//                         aria-controls={
//                           open ? `status-menu-${item.id}` : undefined
//                         }
//                         aria-haspopup="true"
//                         aria-expanded={open ? "true" : undefined}
//                         onClick={handleClick}
//                         variant="outlined"
//                         size="small"
//                         sx={{
//                           textTransform: "none",
//                           borderRadius: 2,
//                           fontWeight: 500,
//                           px: 2,
//                           py: 0.5,
//                           "&:hover": {
//                             backgroundColor: "#f0f0f0",
//                           },
//                         }}
//                       >
//                         Status
//                       </Button>
//                       <Menu
//                         id={`status-menu-${item.id}`}
//                         anchorEl={anchorEl}
//                         open={open}
//                         onClose={handleClose}
//                         anchorOrigin={{
//                           vertical: "bottom",
//                           horizontal: "left",
//                         }}
//                         transformOrigin={{
//                           vertical: "top",
//                           horizontal: "left",
//                         }}
//                         slotProps={{
//                           paper: {
//                             sx: {
//                               boxShadow: "none", // ✅ removes black shadow
//                               border: "1px solid #e0e0e0", // optional subtle border
//                               borderRadius: 2,
//                             },
//                           },
//                           list: {
//                             sx: {
//                               p: 0,
//                               "& .MuiMenuItem-root": {
//                                 px: 3,
//                                 py: 1,
//                                 "&:hover": {
//                                   backgroundColor: "#f5f5f5",
//                                 },
//                               },
//                             },
//                           },
//                         }}
//                       >
//                         <MenuItem onClick={() => handleConfirmedOrder(item.id)}>Confirm Order</MenuItem>
//                         <MenuItem onClick={() => handleShipedOrder(item.id)}>Ship Order</MenuItem>
//                         <MenuItem onClick={() => handleDeliverOrder(item.id)}>Deliver Order</MenuItem>
                        
//                       </Menu>
//                     </TableCell>
//                     <TableCell>
//                       <Button
//                         variant="outlined"
//                         color="error"
//                         size="small"
//                         sx={{
//                           textTransform: "none",
//                           borderRadius: 2,
//                           fontWeight: 500,
//                           "&:hover": { backgroundColor: "#ffeaea" },
//                         }}
//                       >
//                         Delete
//                       </Button>
//                     </TableCell>
//                   </TableRow>
//                 ))
//               ) : (
//                 <TableRow>
//                   <TableCell colSpan={6} align="center">
//                     No products found
//                   </TableCell>
//                 </TableRow>
//               )}
//             </TableBody>
//           </Table>
//         </TableContainer>
//         {/* <section className="w-full px=[3.6rem]">
//           <div className="px-4 py-5 flex justify-center">
//             <Pagination
//               count={products?.totalPages}
//               page={Number(pageNumber)}
//               color="primary"
//               onChange={handlePaginationChange}
//             />
//           </div>
//         </section> */}
//       </Card>
//     </Box>
//   );
// };

// export default OrdersTable;

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { confirmOrder, deleteOrder, deliverOrder, getAllOrders, shipOrder } from "../../State/Admin/Order/orderSlice";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Avatar,
  Button,
  Card,
  CardHeader,
  Typography,
  Box,
  Chip,
} from "@mui/material";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";

const OrdersTable = () => {
  const dispatch = useDispatch();
  const { orders } = useSelector((store) => store.adminOrder);
  console.log(orders);
  // Track which order menu is open
  const [menuState, setMenuState] = useState({ anchorEl: null, orderId: null });

  const handleClick = (event, orderId) => {
    setMenuState({ anchorEl: event.currentTarget, orderId });
  };

  const handleClose = () => {
    setMenuState({ anchorEl: null, orderId: null });
  };

  useEffect(() => {
    dispatch(getAllOrders());
  }, [dispatch]);

  const handleConfirmedOrder = () => {
    if (!menuState.orderId) return;
    dispatch(confirmOrder(menuState.orderId)).then(() => dispatch(getAllOrders()));
    handleClose();
  };

  const handleShipedOrder = () => {
    if (!menuState.orderId) return;
    dispatch(shipOrder(menuState.orderId)).then(() => dispatch(getAllOrders()));
    handleClose();
  };

  const handleDeliverOrder = () => {
    if (!menuState.orderId) return;
    dispatch(deliverOrder(menuState.orderId)).then(() => dispatch(getAllOrders()));
    handleClose();
  };

   const handleDeleteOrder = (orderId) => {
    dispatch(deleteOrder(orderId)).then(() => dispatch(getAllOrders()));
  };

  return (
    <Box
      sx={{
        p: { xs: 2, sm: 4 },
        bgcolor: "#f9fafc",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Card
        sx={{
          width: "100%",
          maxWidth: 1200,
          borderRadius: 3,
          boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
          overflow: "hidden",
        }}
      >
        <CardHeader
          title={
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                color: "#333",
                textAlign: "center",
                letterSpacing: 0.3,
              }}
            >
              Orders
            </Typography>
          }
          sx={{
            background: "#f5f6f8",
            borderBottom: "1px solid #e0e0e0",
            py: 1.5,
          }}
        />

        <TableContainer
          component={Paper}
          sx={{
            borderRadius: 0,
            overflowX: "auto",
            "&::-webkit-scrollbar": { height: 8 },
            "&::-webkit-scrollbar-thumb": { backgroundColor: "#ccc", borderRadius: 4 },
            "&::-webkit-scrollbar-thumb:hover": { backgroundColor: "#999" },
          }}
        >
          <Table
            sx={{
              minWidth: 700,
              "@media (max-width: 768px)": { minWidth: 600 },
            }}
            aria-label="responsive scrollable table"
          >
            <TableHead sx={{ bgcolor: "#fafafa" }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>Image</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Title</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>OrderId</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Price</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Order Date</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>User Name</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Update</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Delete</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {orders?.length ? (
                orders.map((item) => (
                  <TableRow
                    key={item.id}
                    hover
                    sx={{ transition: "0.2s", "&:hover": { backgroundColor: "#f9f9f9" } }}
                  >
                    <TableCell align="left">
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        {item.orderItems.map((orderItem, idx) => (
                          <Avatar
                            key={idx}
                            src={orderItem.product.imageUrl}
                            alt={orderItem.product.title}
                            sx={{ width: 45, height: 45 }}
                          />
                        ))}
                      </Box>
                    </TableCell>

                    <TableCell sx={{ whiteSpace: "nowrap" }}>
                      {item.orderItems.map((orderItem, idx) => (
                        <p key={idx}>{orderItem.product.title}</p>
                      ))}
                    </TableCell>

                    <TableCell>{item.id}</TableCell>
                    <TableCell>₹{item.totalPrice}</TableCell>
                    <TableCell>
                      {new Date(item.orderDate).toLocaleString("en-IN", { dateStyle: "medium" })}
                    </TableCell>
                    <TableCell>{item?.user?.firstName}</TableCell>
                    <TableCell>
                      <Chip
                        label={item.orderStatus}
                        size="small"
                        sx={{
                          fontWeight: 500,
                          color: "#fff",
                          backgroundColor:
                            item.orderStatus === "PENDING"
                              ? "#ff9800"
                              : item.orderStatus === "PLACED"
                              ? "#03a9f4"
                              : item.orderStatus === "CONFIRMED"
                              ? "#4caf50"
                              : item.orderStatus === "SHIPPED"
                              ? "#2196f3"
                              : item.orderStatus === "DELIVERED"
                              ? "#9c27b0"
                              : item.orderStatus === "CANCELLED"
                              ? "#f44336"
                              : "#9e9e9e",
                        }}
                      />
                    </TableCell>

                    <TableCell>
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={(e) => handleClick(e, item.id)}
                        sx={{
                          textTransform: "none",
                          borderRadius: 2,
                          fontWeight: 500,
                          px: 2,
                          py: 0.5,
                          "&:hover": { backgroundColor: "#f0f0f0" },
                        }}
                      >
                        Status
                      </Button>

                      <Menu
                        anchorEl={menuState.anchorEl}
                        open={menuState.orderId === item.id}
                        onClose={handleClose}
                        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                        transformOrigin={{ vertical: "top", horizontal: "left" }}
                        slotProps={{
                          paper: { sx: { boxShadow: "none", border: "1px solid #e0e0e0", borderRadius: 2 } },
                          list: {
                            sx: {
                              p: 0,
                              "& .MuiMenuItem-root": { px: 3, py: 1, "&:hover": { backgroundColor: "#f5f5f5" } },
                            },
                          },
                        }}
                      >
                        <MenuItem onClick={handleConfirmedOrder}>Confirm Order</MenuItem>
                        <MenuItem onClick={handleShipedOrder}>Ship Order</MenuItem>
                        <MenuItem onClick={handleDeliverOrder}>Deliver Order</MenuItem>
                      </Menu>
                    </TableCell>

                    <TableCell>
                      <Button
                        variant="outlined"
                        color="error"
                        size="small"
                        sx={{ textTransform: "none", borderRadius: 2, fontWeight: 500, "&:hover": { backgroundColor: "#ffeaea" } }}
                        onClick={() => handleDeleteOrder(item.id)}
                      >
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={8} align="center">
                    No products found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Box>
  );
};

export default OrdersTable;

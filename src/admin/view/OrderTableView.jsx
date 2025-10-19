import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllOrders } from "../../State/Admin/Order/orderSlice";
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

const OrdersTableView = () => {
  const dispatch = useDispatch();
  const { orders } = useSelector((store) => store.adminOrder);

  useEffect(() => {
    dispatch(getAllOrders());
  }, [dispatch]);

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
              Recent Orders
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
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "#ccc",
              borderRadius: 4,
            },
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
              </TableRow>
            </TableHead>

            <TableBody>
              {orders?.length ? (
                orders.slice(0, 5).map((item) => (
                  <TableRow
                    key={item.id}
                    hover
                    sx={{
                      transition: "0.2s",
                      "&:hover": { backgroundColor: "#f9f9f9" },
                    }}
                  >
                    <TableCell align="left">
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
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
                      {new Date(item.orderDate).toLocaleString("en-IN", {
                        dateStyle: "medium",
                      })}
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

export default OrdersTableView;

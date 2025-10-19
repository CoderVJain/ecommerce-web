import React, { useEffect } from "react";
import {
  Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, Paper, Avatar, Button, Card, CardHeader, Typography, Box
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { getInActiveProducts, makeProductActive } from "../../State/Product/productSlice";


const InactiveProductsTable = () => {
  const dispatch = useDispatch();
  const { inactiveProducts, loading } = useSelector((store) => store.product);
console.log("inactiveProducts" , inactiveProducts)

  useEffect(() => {
    dispatch(getInActiveProducts());
  }, [dispatch]);

  const handleMakeActive = async (productId) => {
    const resultAction = await dispatch(makeProductActive(productId));
    if (makeProductActive.fulfilled.match(resultAction)) {
      dispatch(getInActiveProducts()); // Refresh list after activation
    }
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
              Inactive Products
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
          }}
        >
          <Table sx={{ minWidth: 700 }} aria-label="inactive products table">
            <TableHead sx={{ bgcolor: "#fafafa" }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>Image</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Title</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Category</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Price</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Quantity</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Action</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {inactiveProducts?.length ? (
                inactiveProducts.map((item) => (
                  <TableRow
                    key={item.id}
                    hover
                    sx={{
                      transition: "0.2s",
                      "&:hover": { backgroundColor: "#f9f9f9" },
                    }}
                  >
                    <TableCell>
                      <Avatar
                        src={item.imageUrl}
                        alt={item.title}
                        sx={{ width: 45, height: 45 }}
                      />
                    </TableCell>
                    <TableCell>{item.title}</TableCell>
                    <TableCell>{item.category?.name}</TableCell>
                    <TableCell>₹{item.price}</TableCell>
                    <TableCell>{item.quantity}</TableCell>
                    <TableCell>
                      <Button
                        variant="contained"
                        color="success"
                        size="small"
                        sx={{
                          textTransform: "none",
                          borderRadius: 2,
                          fontWeight: 500,
                          "&:hover": { backgroundColor: "#4ec14e" },
                        }}
                        onClick={() => handleMakeActive(item.id)}
                      >
                        Make Active
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    {loading ? "Loading..." : "No inactive products found"}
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

export default InactiveProductsTable;

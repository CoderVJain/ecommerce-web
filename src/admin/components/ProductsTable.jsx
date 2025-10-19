import React, { useEffect } from "react";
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
  Pagination,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import {
  findProducts,
  softDeleteProduct,
} from "../../State/Product/productSlice.jsx";
import { useNavigate } from "react-router-dom";

const ProductsTable = () => {
  const { products } = useSelector((store) => store.product);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const decodedQueryString = decodeURIComponent(location.search);
  const searchParams = new URLSearchParams(decodedQueryString);

  const pageNumber = searchParams.get("page") || 1;

  const handlePaginationChange = (event, value) => {
    const searchParams = new URLSearchParams(location.search);
    searchParams.set("page", value);

    const query = searchParams.toString();
    navigate({ search: `?${query}` });
  };

  const handleProductDelete = async (productId) => {
    const resultAction = await dispatch(softDeleteProduct(productId));
    if (softDeleteProduct.fulfilled.match(resultAction)) {
      // Re-fetch products after successful deletion
      refreshProducts();
    }
  };

  

  const refreshProducts = () => {
    const data = {
      category: "",
      colors: [],
      sizes: [],
      minPrice: null,
      maxPrice: null,
      minDisocunt: 0,
      sort: "price_low",
      pageNumber: pageNumber,
      pageSize: 10,
      stock: "",
    };
    dispatch(findProducts(data));
  };

  useEffect(() => {
    refreshProducts();
  }, [pageNumber, dispatch]);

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
              All Products
            </Typography>
          }
          sx={{
            background: "#f5f6f8",
            borderBottom: "1px solid #e0e0e0",
            py: 1.5,
          }}
        />

        <div className="mt-5 mb-5">
          <Button
            variant="contained"
            onClick={() => navigate("/admin/products")}
          >
            Active Products
          </Button>
          <Button
            variant="outlined"
            onClick={() => navigate("/admin/inactive-products")} 
            className="ml-5"
          >
            Inactive Products
          </Button>
        </div>

        <TableContainer
          component={Paper}
          sx={{
            borderRadius: 0,
            overflowX: "auto", // ✅ Keeps horizontal scroll
            "&::-webkit-scrollbar": { height: 8 },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "#ccc",
              borderRadius: 4,
            },
            "&::-webkit-scrollbar-thumb:hover": {
              backgroundColor: "#999",
            },
          }}
        >
          <Table
            sx={{
              minWidth: 700,
              "@media (max-width: 768px)": {
                minWidth: 600, // makes table horizontally scrollable on small screens
              },
            }}
            aria-label="responsive scrollable table"
          >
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
              {products.content?.length ? (
                products.content.map((item) => (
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
                    <TableCell sx={{ whiteSpace: "nowrap" }}>
                      {item.title}
                    </TableCell>
                    <TableCell>{item.category?.name}</TableCell>
                    <TableCell>₹{item.price}</TableCell>
                    <TableCell>{item.quantity}</TableCell>
                    <TableCell>
                      <Button
                        variant="outlined"
                        color="error"
                        size="small"
                        sx={{
                          textTransform: "none",
                          borderRadius: 2,
                          fontWeight: 500,
                          "&:hover": { backgroundColor: "#ffeaea" },
                        }}
                        onClick={() => handleProductDelete(item.id)}
                      >
                        Delete
                      </Button>
                      
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    No products found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <section className="w-full px=[3.6rem]">
          <div className="px-4 py-5 flex justify-center">
            <Pagination
              count={products?.totalPages}
              page={Number(pageNumber)}
              color="primary"
              onChange={handlePaginationChange}
            />
          </div>
        </section>
      </Card>
    </Box>
  );
};

export default ProductsTable;

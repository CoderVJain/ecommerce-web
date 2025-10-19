import React, { Fragment, useState } from "react";
import { useDispatch } from "react-redux";
import { createProduct } from "../../State/Product/productSlice";
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  Paper,
} from "@mui/material";

const initalSizes = [
  { name: "XS", quantity: 0 },
  { name: "S", quantity: 0 },
  { name: "M", quantity: 0 },
  { name: "L", quantity: 0 },
  { name: "XL", quantity: 0 },
  { name: "XXL", quantity: 0 },
];

const thirdLevelCategories = [
  "tops",
  "dresses",
  "pants",
  "denim",
  "sweaters",
  "t-shirts",
  "jackets",
  "lehenga",
  "activewear",
  "browse-all",
  "watches",
  "wallets",
  "bags",
  "sunglasses",
  "hats",
  "belts",
  "full-nelson",
  "my-way",
  "re-arranged",
  "counterfeit",
  "significant-other",
];

const CreateProductForm = () => {
  const [productData, setProductData] = useState({
    imageUrl: "",
    brand: "",
    title: "",
    color: "",
    discountedPrice: "",
    price: "",
    discountPercent: "",
    size: initalSizes,
    quantity: "",
    topLevelCategory: "",
    secondLevelCategory: "",
    thirdLevelCategory: "",
    description: "",
  });

  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSizeChange = (e, index) => {
    let { name, value } = e.target;
    name = name === "size_quantity" ? "quantity" : name;

    const sizes = [...productData.size];
    sizes[index][name] = value;
    setProductData((prevState) => ({
      ...prevState,
      size: sizes,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await dispatch(createProduct(productData));
      // Reset the form after successful submission
      setProductData({
        imageUrl: "",
        brand: "",
        title: "",
        color: "",
        discountedPrice: "",
        price: "",
        discountPercent: "",
        size: initalSizes.map((s) => ({ ...s })),
        quantity: "",
        topLevelCategory: "",
        secondLevelCategory: "",
        thirdLevelCategory: "",
        description: "",
      });
      // Optionally, show a success message
      alert("Product added successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to add product");
    }
  };

  return (
    <Fragment>
      <Typography variant="h3" sx={{ textAlign: "center", mb: 4 }}>
        Add New Product
      </Typography>

      <Paper sx={{ p: 4, maxWidth: 1000, mx: "auto" }} elevation={3}>
        <form onSubmit={handleSubmit}>
          {/* Image URL */}
          <TextField
            fullWidth
            label="Image URL"
            name="imageUrl"
            value={productData.imageUrl}
            onChange={handleChange}
            sx={{ mb: 3 }}
          />

          {/* Brand + Title */}
          <Box display="flex" gap={2} flexWrap="wrap" mb={3}>
            <TextField
              fullWidth
              label="Brand"
              name="brand"
              value={productData.brand}
              onChange={handleChange}
              sx={{ flex: 1 }}
            />
            <TextField
              fullWidth
              label="Title"
              name="title"
              value={productData.title}
              onChange={handleChange}
              sx={{ flex: 1 }}
            />
          </Box>

          {/* Color + Quantity */}
          <Box display="flex" gap={2} flexWrap="wrap" mb={3}>
            <TextField
              fullWidth
              label="Color"
              name="color"
              value={productData.color}
              onChange={handleChange}
              sx={{ flex: 1 }}
            />
            <TextField
              fullWidth
              label="Quantity"
              name="quantity"
              type="number"
              value={productData.quantity}
              onChange={handleChange}
              sx={{ flex: 1 }}
            />
          </Box>

          {/* Price + Discount */}
          <Box display="flex" gap={2} flexWrap="wrap" mb={3}>
            <TextField
              fullWidth
              label="Price"
              name="price"
              type="number"
              value={productData.price}
              onChange={handleChange}
              sx={{ flex: 1 }}
            />
            <TextField
              fullWidth
              label="Discounted Price"
              name="discountedPrice"
              type="number"
              value={productData.discountedPrice}
              onChange={handleChange}
              sx={{ flex: 1 }}
            />
            <TextField
              fullWidth
              label="Discount Percent"
              name="discountPercent"
              type="number"
              value={productData.discountPercent}
              onChange={handleChange}
              sx={{ flex: 1 }}
            />
          </Box>

          {/* Categories (3 in a row) */}
          <Box display="flex" gap={2} flexWrap="wrap" mb={3}>
            <FormControl fullWidth sx={{ flex: 1 }}>
              <InputLabel>Top Level Category</InputLabel>
              <Select
                label="Top Level Category"
                name="topLevelCategory"
                value={productData.topLevelCategory}
                onChange={handleChange}
              >
                <MenuItem value="men">Men</MenuItem>
                <MenuItem value="women">Women</MenuItem>
                <MenuItem value="kids">Kids</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth sx={{ flex: 1 }}>
              <InputLabel>Second Level Category</InputLabel>
              <Select
                label="Second Level Category"
                name="secondLevelCategory"
                value={productData.secondLevelCategory}
                onChange={handleChange}
              >
                <MenuItem value="clothing">Clothing</MenuItem>
                <MenuItem value="accessories">Accessories</MenuItem>
                <MenuItem value="brands">Brands</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth sx={{ flex: 1 }}>
              <InputLabel>Third Level Category</InputLabel>
              <Select
                label="Third Level Category"
                name="thirdLevelCategory"
                value={productData.thirdLevelCategory}
                onChange={handleChange}
              >
                {thirdLevelCategories.map((category) => (
                  <MenuItem key={category} value={category}>
                    {category
                      .split("-")
                      .map(
                        (word) => word.charAt(0).toUpperCase() + word.slice(1)
                      )
                      .join(" ")}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          {/* Description — full width */}
          <TextField
            fullWidth
            label="Description"
            name="description"
            multiline
            rows={4}
            value={productData.description}
            onChange={handleChange}
            sx={{ mb: 4 }}
          />

          {/* Sizes */}
          <Typography variant="h6" sx={{ mb: 2 }}>
            Sizes
          </Typography>

          <Box display="flex" flexWrap="wrap" gap={2} mb={3}>
            {productData.size.map((size, index) => (
              <Box
                key={index}
                display="flex"
                gap={2}
                flex="1 1 48%"
                minWidth="300px"
              >
                <TextField
                  fullWidth
                  label="Size Name"
                  name="name"
                  value={size.name}
                  onChange={(event) => handleSizeChange(event, index)}
                />
                <TextField
                  fullWidth
                  label="Size Quantity"
                  name="size_quantity"
                  type="number"
                  value={size.quantity}
                  onChange={(event) => handleSizeChange(event, index)}
                />
              </Box>
            ))}
          </Box>

          {/* Submit Button */}
          <Button
            variant="contained"
            color="primary"
            size="large"
            type="submit"
            fullWidth
          >
            Add New Product
          </Button>
        </form>
      </Paper>
    </Fragment>
  );
};

export default CreateProductForm;

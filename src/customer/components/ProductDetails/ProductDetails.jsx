import { StarIcon } from "@heroicons/react/20/solid";
import { Box, Button, Grid, Rating } from "@mui/material";
import LinearProgress from "@mui/material/LinearProgress";
import ProductReviewCard from "./ProductReviewCard";
import mensKurta from "../../data/mens_kurta";
import HomeSectionCard from "../HomeSectionCard/HomeSectionCard";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { findProductByID } from "../../../State/Product/productSlice";
import { addItemToCart } from "../../../State/Cart/cartSlice";

export default function ProductDetails() {
  const navigate = useNavigate();
  const params = useParams();
  const dispatch = useDispatch();
  const { product } = useSelector((store) => store.product);
  const [selectedSize, setSelectedSize] = useState("");
  
  
  const handleAddToCart = () => {
    const data = {
      productId:params.productId,
      size: selectedSize,
      quantity : "1",
    }
    
    dispatch(addItemToCart(data))
    navigate("/cart");
  };

  useEffect(() => {
    dispatch(findProductByID(params.productId));
  }, [dispatch, params.productId]);

  return (
    <div className="bg-white lg:px-20 md:px-20 ">
      <div className="pt-6">
        <nav aria-label="Breadcrumb">
          <ol
            role="list"
            className="mx-auto flex max-w-2xl items-center space-x-2 px-4 sm:px-6 lg:max-w-7xl lg:px-8"
          >
            <li>
              <div className="flex items-center">
                <a className="mr-2 text-sm font-medium text-gray-900">
                  {product?.category?.parentCategory?.parentCategory?.name}
                </a>
                <svg
                  fill="currentColor"
                  width={16}
                  height={20}
                  viewBox="0 0 16 20"
                  aria-hidden="true"
                  className="h-5 w-4 text-gray-300"
                >
                  <path d="M5.697 4.34L8.98 16.532h1.327L7.025 4.341H5.697z" />
                </svg>
              </div>
            </li>
            <li>
              <div className="flex items-center">
                <a className="mr-2 text-sm font-medium text-gray-900">
                  {product?.category?.parentCategory?.name}
                </a>
                <svg
                  fill="currentColor"
                  width={16}
                  height={20}
                  viewBox="0 0 16 20"
                  aria-hidden="true"
                  className="h-5 w-4 text-gray-300"
                >
                  <path d="M5.697 4.34L8.98 16.532h1.327L7.025 4.341H5.697z" />
                </svg>
              </div>
            </li>

            <li className="text-sm">
              <a
                aria-current="page"
                className="font-medium text-gray-500 hover:text-gray-600"
              >
                {product?.category.name}
              </a>
            </li>
          </ol>
        </nav>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-10 px-4 pt-10">
          {/* Image gallery */}
          <div className="flex flex-col items-center">
            <div className="overflow-hidden rounded-lg max-w-[30rem] max-h-[35rem]">
              <img
                alt={product?.title}
                src={product?.imageUrl}
                className="row-span-2 aspect-3/4 size-full rounded-lg object-cover max-lg:hidden"
              />
            </div>
            {/* <div className="flex flex-wrap space-x-5 justify-center">
              {product.images.map((image) => (
                <div className="aspect-h-2 aspect-w-3 overflow-hidden rounded-lg max-w-[5rem] max-h-[5rem] mt-4 ">
                  <img
                    alt={image.alt}
                    src={image.src}
                    className="col-start-2 aspect-3/2 size-full rounded-lg object-cover max-lg:hidden"
                  />
                </div>
              ))}
            </div> */}
          </div>
          {/* Product info */}
          <div className="lg:col-span-1 mx-auto max-w-2xl px-4 pb-16 sm:px-6 lg:max-w-7xl lg:px-8">
            <div className="lg:col-span-2">
              {/* Brand Name */}
              <h1 className="text-lg lg:text-xl font-medium text-gray-500 tracking-wide uppercase">
                {product?.brand}
              </h1>

              {/* Product Name */}
              <h2 className="text-xl lg:text-2xl font-semibold text-gray-900 mt-1">
                {product?.title}
              </h2>
            </div>

            {/* Options */}
            <div className="mt-4 lg:row-span-3 lg:mt-0">
              <h2 className="sr-only">Product information</h2>

              <div className="flex items-center mt-6 text-lg lg:text-xl space-x-5">
                <p className=" font-semibold text-gray-900">
                  ₹{product?.discountedPrice}
                </p>
                <p className="opacity-50 line-through text-gray-500">
                  ₹{product?.price}
                </p>
                <p className="font-semibold text-green-600">
                  {product?.discountPercent}% off
                </p>
              </div>

              {/* Reviews */}
              <div className="mt-6">
                <div className="flex items-center space-x-3">
                  <Rating name="read-only" value={4.5} readOnly />
                  <p className="opacity-50 text-sm">
                    {product?.ratings?.length} Ratings
                  </p>
                  <p className="ml-1 cursor-pointer text-sm font-medium text-indigo-600 hover:text-indigo-500">
                    {product?.reviews?.length} Reviews
                  </p>
                </div>
              </div>

              <form className="mt-10">
                {/* Sizes */}
                <div className="mt-10">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-medium text-gray-900">Size</h3>
                  </div>

                  <fieldset aria-label="Choose a size" className="mt-4">
                    <div className="grid grid-cols-4 gap-3">
                      {product?.sizes
                      ?.filter((size) => size.quantity > 0)
                      .map((size) => (
                        <label
                          aria-label={size.name}
                          className="group relative flex items-center justify-center rounded-md border border-gray-300 bg-white p-3 has-checked:border-indigo-600 has-checked:bg-indigo-600 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-indigo-600 has-disabled:border-gray-400 has-disabled:bg-gray-200 has-disabled:opacity-25"
                        >
                          <input
                            name="size"
                            type="radio"
                            value={size.name}
                            checked={selectedSize === size.name}
                            onChange={(e) => setSelectedSize(e.target.value)}
                            className="absolute inset-0 appearance-none focus:outline-none disabled:cursor-not-allowed"
                          />
                          <span className="text-sm font-medium text-gray-900 uppercase group-has-checked:text-white">
                            {size.name}
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                </div>

                <Button
                  variant="contained"
                  sx={{
                    px: "2rem",
                    py: "1rem",
                    bgcolor: "#9155fd",
                    mt: "1rem",
                  }}
                  onClick={handleAddToCart}
                >
                  {" "}
                  Add to cart
                </Button>
              </form>
            </div>

            <div className="py-10 lg:col-span-2 lg:col-start-1 lg:border-r lg:border-gray-200 lg:pt-6 lg:pr-8 lg:pb-16">
              {/* Description and details */}
              <div>
                <h3 className="sr-only">Description</h3>

                <div className="space-y-6">
                  <p className="text-base text-gray-900">
                    {product?.description}
                  </p>
                </div>
              </div>

              <div className="mt-10">
                <h3 className="text-sm font-medium text-gray-900">
                  Highlights
                </h3>

                {/* <div className="mt-4">
                  <ul role="list" className="list-disc space-y-2 pl-4 text-sm">
                    {product.highlights.map((highlight) => (
                      <li key={highlight} className="text-gray-400">
                        <span className="text-gray-600">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div> */}
              </div>

              <div className="mt-10">
                <h2 className="text-sm font-medium text-gray-900">Details</h2>

                <div className="mt-4 space-y-6">
                  <p className="text-sm text-gray-600">
                    {product?.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* rating and reviews */}
        <section className="mt-12 sm:px-20">
          <h2 className="text-xl lg:text-2xl font-bold text-gray-900 border-b border-gray-200 pb-3 mb-6">
            Customer Reviews & Ratings
          </h2>

          <div className="border rounded-lg p-6 bg-white shadow-sm">
            <Grid container spacing={6}>
              {/* Reviews column */}
              <Grid item xs={12} lg={8}>
                <div className="space-y-5">
                  <ProductReviewCard />
                </div>
              </Grid>

              {/* Rating summary column */}
              <Grid item xs={12} lg={4}>
                <h3 className="text-lg font-semibold mb-3">Overall Rating</h3>
                <div className="flex items-center space-x-3 mb-4">
                  <Rating value={4.6} precision={0.5} readOnly />
                  <p className="opacity-60 text-sm">54,890 Ratings</p>
                </div>

                <Box className="space-y-3">
                  {/* Example static bars */}
                  <Grid container alignItems="center" spacing={1}>
                    <Grid item xs={4} sm={3}>
                      <p className="text-sm">Excellent</p>
                    </Grid>
                    <Grid item xs={6}>
                      <LinearProgress
                        variant="determinate"
                        value={70}
                        sx={{
                          bgcolor: "#e5e7eb",
                          borderRadius: 4,
                          height: 7,
                          "& .MuiLinearProgress-bar": {
                            backgroundColor: "#16a34a",
                          },
                        }}
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <p className="text-sm text-right">70%</p>
                    </Grid>
                  </Grid>

                  <Grid container alignItems="center" spacing={1}>
                    <Grid item xs={4} sm={3}>
                      <p className="text-sm">Very Good</p>
                    </Grid>
                    <Grid item xs={6}>
                      <LinearProgress
                        variant="determinate"
                        value={20}
                        sx={{
                          bgcolor: "#e5e7eb",
                          borderRadius: 4,
                          height: 7,
                          "& .MuiLinearProgress-bar": {
                            backgroundColor: "#10b981",
                          },
                        }}
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <p className="text-sm text-right">20%</p>
                    </Grid>
                  </Grid>

                  <Grid container alignItems="center" spacing={1}>
                    <Grid item xs={4} sm={3}>
                      <p className="text-sm">Average</p>
                    </Grid>
                    <Grid item xs={6}>
                      <LinearProgress
                        variant="determinate"
                        value={7}
                        sx={{
                          bgcolor: "#e5e7eb",
                          borderRadius: 4,
                          height: 7,
                          "& .MuiLinearProgress-bar": {
                            backgroundColor: "#f59e0b",
                          },
                        }}
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <p className="text-sm text-right">7%</p>
                    </Grid>
                  </Grid>

                  <Grid container alignItems="center" spacing={1}>
                    <Grid item xs={4} sm={3}>
                      <p className="text-sm">Poor</p>
                    </Grid>
                    <Grid item xs={6}>
                      <LinearProgress
                        variant="determinate"
                        value={2}
                        sx={{
                          bgcolor: "#e5e7eb",
                          borderRadius: 4,
                          height: 7,
                          "& .MuiLinearProgress-bar": {
                            backgroundColor: "#ef4444",
                          },
                        }}
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <p className="text-sm text-right">2%</p>
                    </Grid>
                  </Grid>

                  <Grid container alignItems="center" spacing={1}>
                    <Grid item xs={4} sm={3}>
                      <p className="text-sm">Terrible</p>
                    </Grid>
                    <Grid item xs={6}>
                      <LinearProgress
                        variant="determinate"
                        value={1}
                        sx={{
                          bgcolor: "#e5e7eb",
                          borderRadius: 4,
                          height: 7,
                          "& .MuiLinearProgress-bar": {
                            backgroundColor: "#6b7280",
                          },
                        }}
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <p className="text-sm text-right">1%</p>
                    </Grid>
                  </Grid>
                </Box>
              </Grid>
            </Grid>
          </div>
        </section>

        {/* similar products */}
        <section className="pt-12">
          <h2 className="text-xl lg:text-2xl font-bold text-gray-900 border-b border-gray-200 pb-3 mb-6">
            Similar Products You Might Like
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {mensKurta.map((item, index) => (
              <HomeSectionCard key={index} product={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

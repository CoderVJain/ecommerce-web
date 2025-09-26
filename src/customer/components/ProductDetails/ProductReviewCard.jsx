import { Avatar, Box, Grid, Rating } from "@mui/material";
import React from "react";

const reviews = [
  {
    id: 1,
    name: "Raam",
    date: "April 5, 2024",
    rating: 4.5,
    comment: "Nice product, I love this shirt. Quality is really good.",
  },
  {
    id: 2,
    name: "Ankit",
    date: "March 28, 2024",
    rating: 5,
    comment: "Amazing fit and fabric, totally worth the price!",
  },
  {
    id: 3,
    name: "Priya",
    date: "March 10, 2024",
    rating: 4,
    comment: "Good quality, but the delivery was a little late.",
  },
];

const ProductReviewCard = () => {
  return (
    <div className="space-y-6">
      {reviews.map((review) => (
        <Grid key={review.id} container spacing={2} gap={2} className="p-4 border rounded-lg shadow-sm">
          <Grid item xs={1}>
            <Box>
              <Avatar
                sx={{ width: 56, height: 56, bgcolor: "#9155fd" }}
              >
                {review.name.charAt(0)}
              </Avatar>
            </Box>
          </Grid>
          <Grid item xs={10}>
            <div className="flex items-center justify-between">
              <p className="font-semibold">{review.name}</p>
              <p className="text-xs text-gray-500">{review.date}</p>
            </div>
            <Rating value={review.rating} precision={0.5} readOnly />
            <p className="text-sm text-gray-700 mt-1">{review.comment}</p>
          </Grid>
        </Grid>
      ))}
    </div>
    
  );
};

export default ProductReviewCard;

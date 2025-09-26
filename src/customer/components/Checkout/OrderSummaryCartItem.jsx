import React from "react";
import { IconButton, Button } from "@mui/material";
import RemoveCircleOutlineIcon from "@mui/icons-material/RemoveCircleOutline";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";



const OrderSummaryItemCart = ({ item }) => {

  if (!item) return null; // ✅ prevent crashes

  return (
    <div className="p-5 shadow-md lg:border rounded-md mb-2">
      {/* Product Image + Info */}
      <div className="flex items-center">
        <div className="w-[5rem] h-[5rem] lg:w-[9rem] lg:h-[9rem] flex-shrink-0">
          <img
            className="w-full h-full object-cover object-top rounded"
            src={item?.product?.imageUrl}
            alt={item?.product?.brand || "Product"}
          />
        </div>

        <div className="ml-5 flex-1 space-y-1">
          <p className="font-semibold">{item.title}</p>
          <p className="opacity-70 text-sm">
            Size: {item?.product.size}, {item?.product?.color}
          </p>
          <p className="opacity-70 text-sm">Seller: Christopher</p>

          {/* Price Section */}
          <div className="flex items-center mt-2">
            <p className="text-lg font-bold text-gray-900">
              ₹{item?.product?.discountedPrice}
            </p>
            <p className="text-sm line-through text-gray-500 ml-2">
              ₹{item?.product?.price}
            </p>
            <p className="text-sm font-semibold text-green-600 ml-2">
              {item?.product?.discountPercent}% off
            </p>
          </div>
          
        </div>
      </div>
      
    </div>
  );
};

export default OrderSummaryItemCart;

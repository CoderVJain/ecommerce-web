import React from "react";
import { IconButton, Button } from "@mui/material";
import RemoveCircleOutlineIcon from "@mui/icons-material/RemoveCircleOutline";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import { useDispatch } from "react-redux";
import { removerCartItem, updateCartItem } from "../../../State/Cart/cartSlice";

const CartItem = ({ product }) => {
  const dispatch = useDispatch();

  const handleUpdateCartItem = (num) => {
    const data = {
      cartItemId: product?.id, // ✅ path variable
      data: { quantity: product.quantity + num }, // ✅ request body
    };
    console.log(data);
    dispatch(updateCartItem(data));
  };

  const handleRemoveCartItem = () => {
    dispatch(removerCartItem(product?.id));
  };

  if (!product) return null; // ✅ prevent crashes

  return (
    <div className="p-5 shadow-md lg:border rounded-md mb-2">
      {/* Product Image + Info */}
      <div className="flex items-center">
        <div className="w-[5rem] h-[5rem] lg:w-[9rem] lg:h-[9rem] flex-shrink-0">
          <img
            className="w-full h-full object-cover object-top rounded"
            src={product?.product?.imageUrl}
            alt={product?.product?.title || "Product"}
          />
        </div>

        <div className="ml-5 flex-1 space-y-1">
          <p className="font-semibold">{product.title}</p>
          <p className="opacity-70 text-sm">
            Size: {product?.size}, {product?.product?.color}
          </p>
          <p className="opacity-70 text-sm">Seller: Christopher</p>

          {/* Price Section */}
          <div className="flex items-center mt-2">
            <p className="text-lg font-bold text-gray-900">
              ₹{product?.product?.discountedPrice}
            </p>
            <p className="text-sm line-through text-gray-500 ml-2">
              ₹{product?.product?.price}
            </p>
            <p className="text-sm font-semibold text-green-600 ml-2">
              {product?.product?.discountPercent}% off
            </p>
          </div>
        </div>
      </div>

      {/* Quantity + Remove */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center lg:space-x-10 pt-4">
        {/* Quantity Controls */}
        <div className="flex items-center space-x-2">
          <IconButton
            size="small"
            onClick={() => handleUpdateCartItem(-1)}
            disabled={product.quantity <= 1}
          >
            <RemoveCircleOutlineIcon />
          </IconButton>
          <span
            className="py-1 px-6 border rounded-sm text-center"
            
          >
            {product.quantity}
          </span>
          <IconButton size="small"
          onClick={() => handleUpdateCartItem(1)}>
            <AddCircleOutlineIcon />
          </IconButton>
        </div>

        {/* Remove Button */}
        <div className="mt-2 lg:mt-0">
          <Button
            onClick={handleRemoveCartItem}
            variant="outlined"
            color="error"
          >
            Remove
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;

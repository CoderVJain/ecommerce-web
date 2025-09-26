// import React, { useEffect } from "react";
// import CartItem from "./CartItem";
// import { Button } from "@mui/material";
// import { useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { getUserCart } from "../../../State/Cart/cartSlice";

// const Cart = () => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const { cart } = useSelector((store) => store.cart);

//   const handleCheckout = () => {
//     navigate("/checkout?step=2");
//   };


//   // cartItems is being updated so see that
//   useEffect(() => {
//     dispatch(getUserCart());
//   }, [dispatch]);

//   return (
//     <div>
//       <div className="mt-10 mb-10 lg:grid grid-cols-3 lg:px-16 relative gap-8">
//         {/* Left Side - Cart Items */}
//         <div className="col-span-2 space-y-5">
//           {cart?.cartItems?.map((item, index) => (
//             <CartItem key={index} product={item} />
//           ))}
//         </div>

//         {/* Right Side - Price Details */}
//         <div className="px-5 sticky top-0 h-fit mt-5 lg:mt-0">
//           <div className="border rounded-lg shadow-md p-5 bg-white flex flex-col justify-evenly h-full min-h-[320px]">
//             {/* Top Section */}
//             <div>
//               <p className="uppercase opacity-70 font-bold pb-3 text-sm">
//                 Price Details
//               </p>
//               <hr className="mb-4" />

//               {/* Price Breakdown */}
//               <div className="space-y-3 text-sm">
//                 <div className="flex justify-between text-gray-800">
//                   <span>Price ({cart?.cartItems?.length} items)</span>
//                   <span className="font-medium">₹{cart?.totalPrice}</span>
//                 </div>

//                 <div className="flex justify-between text-gray-800">
//                   <span>Discount</span>
//                   <span className="text-green-600 font-medium">
//                     {cart?.discount === 0
//                       ? cart?.discount
//                       : `- ${cart?.discount}`}
//                   </span>
//                 </div>

//                 <div className="flex justify-between text-gray-800">
//                   <span>Delivery Charges</span>
//                   <span className="text-green-600 font-medium">Free</span>
//                 </div>

//                 <hr className="my-2" />

//                 <div className="flex justify-between text-lg font-bold">
//                   <span>Total Amount</span>
//                   <span className="text-green-700">
//                     ₹{cart?.totalDiscountedPrice}
//                   </span>
//                 </div>
//               </div>
//             </div>

//             {/* Bottom Section - Checkout Button */}
//             <div className="mt-1">
//               <Button
//                 variant="contained"
//                 fullWidth
//                 className="rounded-lg"
//                 sx={{ px: "2.5rem", py: "0.9rem", bgcolor: "#9155fd" }}
//                 onClick={handleCheckout}
//               >
//                 Checkout
//               </Button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Cart;

import React, { useEffect } from "react";
import CartItem from "./CartItem";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getUserCart } from "../../../State/Cart/cartSlice";

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { cart } = useSelector((store) => store.cart);

  const handleCheckout = () => {
    navigate("/checkout?step=2");
  };

  useEffect(() => {
    dispatch(getUserCart());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-5 lg:px-16">
      {cart?.cartItems?.length === 0 ? (
        // ✅ Empty Cart UI
        <div className="flex flex-col items-center justify-center mt-20">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png"
            alt="Empty Cart"
            className="w-40 mb-6 opacity-80"
          />
          <h2 className="text-xl font-semibold text-gray-700">
            Your cart is empty
          </h2>
          <p className="text-gray-500 mt-2">
            Add items that you like to your cart.
          </p>
          <Button
            variant="contained"
            sx={{ mt: 4, bgcolor: "#9155fd" }}
            onClick={() => navigate("/")}
          >
            Continue Shopping
          </Button>
        </div>
      ) : (
        // ✅ Cart With Items
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Side - Cart Items */}
          <div className="col-span-2 space-y-5">
            <h1 className="text-2xl font-semibold text-gray-800 mb-5">
              Shopping Cart ({cart?.cartItems?.length} items)
            </h1>
            {cart?.cartItems?.map((item, index) => (
              <CartItem key={index} product={item} />
            ))}
          </div>

          {/* Right Side - Price Details */}
          <div className="sticky top-20 h-fit">
            <div className="border rounded-lg shadow-md p-5 bg-white flex flex-col justify-evenly h-full min-h-[320px]">
              <div>
                <p className="uppercase opacity-70 font-bold pb-3 text-sm">
                  Price Details
                </p>
                <hr className="mb-4" />

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-gray-800">
                    <span>Price ({cart?.cartItems?.length} items)</span>
                    <span className="font-medium">₹{cart?.totalPrice}</span>
                  </div>

                  <div className="flex justify-between text-gray-800">
                    <span>Discount</span>
                    <span className="text-green-600 font-medium">
                      {cart?.discount === 0
                        ? "₹0"
                        : `- ₹${cart?.discount}`}
                    </span>
                  </div>

                  <div className="flex justify-between text-gray-800">
                    <span>Delivery Charges</span>
                    <span className="text-green-600 font-medium">Free</span>
                  </div>

                  <hr className="my-2" />

                  <div className="flex justify-between text-lg font-bold">
                    <span>Total Amount</span>
                    <span className="text-green-700">
                      ₹{cart?.totalDiscountedPrice}
                    </span>
                  </div>
                </div>
              </div>

              {/* Checkout Button */}
              <div className="mt-5">
                <Button
                  variant="contained"
                  fullWidth
                  className="rounded-lg"
                  sx={{ px: "2.5rem", py: "0.9rem", bgcolor: "#9155fd" }}
                  onClick={handleCheckout}
                >
                  Proceed to Checkout
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;


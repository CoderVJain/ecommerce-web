import React, { useEffect } from "react";
import AddressCard from "../AddressCard/AddressCard.jsx";
import { useDispatch, useSelector } from "react-redux";
import { getOrderById } from "../../../State/Order/orderSlice.jsx";
import { useLocation } from "react-router-dom";
import OrderSummaryItemCart from "./OrderSummaryCartItem.jsx";
import { Button } from "@mui/material";
import { createPayment } from "../../../State/Payment/paymentSlice"; 

const OrderSummary = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const orderId = searchParams.get("order_id");

  const { order } = useSelector((store) => store.order);
  const { sessionUrl, loading, error } = useSelector((store) => store.payment); 

  useEffect(() => {
    dispatch(getOrderById(orderId));
  }, [orderId]);

  // Redirect to Stripe checkout when sessionUrl is available
  useEffect(() => {
    if (sessionUrl) {
      window.location.href = sessionUrl;
    }
  }, [sessionUrl]);

  const handlePayment = () => {
    dispatch(createPayment(orderId));
  };

  return (
    <div>
      <div className="p-5 shadow-lg rounded-s-md border">
        <AddressCard address={order?.shippingAddress} />
      </div>

      <div className="mt-10 mb-10 lg:grid grid-cols-3 lg:px-16 relative gap-8">
        {/* Left Side - Cart Items */}
        <div className="col-span-2 space-y-5">
          {order?.orderItems?.map((item, index) => (
            <OrderSummaryItemCart key={index} item={item} />
          ))}
        </div>

        {/* Right Side - Price Details */}
        <div className="px-5 sticky top-0 h-fit mt-5 lg:mt-0">
          <div className="border rounded-lg shadow-md p-5 bg-white flex flex-col justify-evenly h-full min-h-[320px]">
            {/* Top Section */}
            <div>
              <p className="uppercase opacity-70 font-bold pb-3 text-sm">
                Price Details
              </p>
              <hr className="mb-4" />

              {/* Price Breakdown */}
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-800">
                  <span>Price ({order?.orderItems?.length} items)</span>
                  <span className="font-medium">₹{order?.totalPrice}</span>
                </div>

                <div className="flex justify-between text-gray-800">
                  <span>Discount</span>
                  <span className="text-green-600 font-medium">
                    {order?.discount === 0 ? order?.discount : `- ${order?.discount}`}
                  </span>
                </div>

                <div className="flex justify-between text-gray-800">
                  <span>Delivery Charges</span>
                  <span className="text-green-600 font-medium">Free</span>
                </div>

                <hr className="my-2" />

                <div className="flex justify-between text-lg font-bold">
                  <span>Total Amount</span>
                  <span className="text-green-700">₹{order?.totalDiscountedPrice}</span>
                </div>

                {/* Payment Button */}
                <div className="mt-4">
                  <Button
                    variant="contained"
                    fullWidth
                    className="rounded-lg"
                    sx={{ px: "2.5rem", py: "0.9rem", bgcolor: "#9155fd" }}
                    onClick={handlePayment}
                    disabled={loading}
                  >
                    {loading ? "Redirecting..." : "Pay with Stripe"}
                  </Button>
                  {error && <p className="text-red-500 mt-2 text-sm">{error}</p>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;

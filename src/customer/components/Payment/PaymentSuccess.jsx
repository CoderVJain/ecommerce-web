import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { updatePaymentService } from "../../../State/Payment/paymentService";
import OrderTracker from "../Order/OrderTracker";
import { Alert, AlertTitle, Grid, CircularProgress } from "@mui/material";
import { getOrderById } from "../../../State/Order/orderSlice";



const PaymentSuccess = () => {
  const [loading, setLoading] = useState(true);
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const jwt = useSelector((store) => store.auth.jwt);
  const { order } = useSelector((store) => store.order);
 

  const urlParams = new URLSearchParams(window.location.search);
  const orderId = urlParams.get("order_id");

  useEffect(() => {
    dispatch(getOrderById(orderId));
  }, [orderId]);

  

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        const urlParams = new URLSearchParams(window.location.search);
        const sessionId = urlParams.get("session_id");

        if (!sessionId || !orderId) {
          setPaymentStatus("FAILED");
          setMessage("No session found. Payment not verified.");
          setLoading(false);
          return;
        }

        const response = await updatePaymentService(
          { sessionId, orderId },
          jwt
        );

        if (response?.status) {
          setPaymentStatus("SUCCESS");
          setMessage(response.message || "Your payment was successful!");
        } else {
          setPaymentStatus("FAILED");
          setMessage(response.message || "Payment verification failed.");
        }
      } catch (error) {
        setPaymentStatus("FAILED");
        setMessage(
          error.response?.data?.message ||
            "Something went wrong while verifying payment."
        );
      } finally {
        setLoading(false);
      }
    };

    verifyPayment();
  }, [jwt]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      {loading ? (
        <div className="flex flex-col items-center space-y-4">
          <CircularProgress />
          <p className="text-lg font-medium text-gray-700">
            Verifying payment, please wait...
          </p>
        </div>
      ) : paymentStatus === "SUCCESS" ? (
        <div className="max-w-3xl w-full space-y-8">
          <Alert
            severity="success"
            variant="filled"
            sx={{ borderRadius: 3, p: 3, boxShadow: 2 }}
          >
            <AlertTitle className="text-xl font-bold">
              ✅ Payment Successful
            </AlertTitle>
            <p className="text-md">{message}</p>
          </Alert>

          <OrderTracker activeStep={1} />

          <div className="p-5 shadow-md lg:border rounded-md mb-2">
            {order?.orderItems.map((item) => (
              <div className="flex items-center">
                <div className="w-[5rem] h-[5rem] lg:w-[9rem] lg:h-[9rem] flex-shrink-0">
                  <img
                    className="w-full h-full object-cover object-top rounded"
                    src={item?.product?.imageUrl}
                    alt={item?.product?.title || "Product"}
                  />
                </div>

                <div className="ml-5 flex-1 space-y-1">
                  <p className="font-semibold">{item?.product?.title}</p>
                  <p className="opacity-70 text-sm">
                    Size: {item?.size}, {item?.product?.color}
                  </p>
                  <p className="opacity-70 text-sm">
                    Seller: {item.product.brand}
                  </p>

                  {/* Price Section */}
                  <div className="flex items-center mt-2">
                    <p className="text-lg font-bold text-gray-900">
                      ₹{item?.discountedPrice}
                    </p>
                    <p className="text-sm line-through text-gray-500 ml-2">
                      ₹{item?.price}
                    </p>
                    <p className="text-sm font-semibold text-green-600 ml-2">
                      {item?.product?.discountPercent}% off
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
        </div>
      ) : (
        <div className="max-w-md w-full bg-white p-6 rounded-2xl shadow-lg text-center">
          <Alert
            severity="error"
            variant="filled"
            sx={{ mb: 3, borderRadius: 2 }}
          >
            <AlertTitle className="text-lg font-bold">
              ❌ Payment Failed
            </AlertTitle>
            <p>{message}</p>
          </Alert>
          <button
            className="w-full mt-4 px-4 py-3 bg-red-600 text-white font-semibold rounded-lg shadow hover:bg-red-700 transition"
            onClick={() => navigate(`/cart`)}
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  );
};

export default PaymentSuccess;

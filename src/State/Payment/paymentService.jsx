import axios from "axios";
import { API_BASE_URL } from "../../customer/config/api_config";

export const createPaymentService = async (orderId, jwt) => {
  try {

    const response = await axios.post(
      `${API_BASE_URL}/api/payments/${orderId}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${jwt}`,
          "Content-Type": "application/json",
        },
      }
    );

    

    return response.data; // return StripeResponse object
  } catch (error) {
    console.error("Payment error:", error);
    throw error; // let slice handle failure
  }
};

export const updatePaymentService = async (reqData, jwt) => {
  try {

    const response = await axios.get(
      `${API_BASE_URL}/api/payment-success?session_id=${reqData.sessionId}&order_id=${reqData.orderId}`,
      {
        headers: {
          Authorization: `Bearer ${jwt}`,
          "Content-Type": "application/json",
        },
      }
    );

    

    return response.data; // return StripeResponse object
  } catch (error) {
    console.error("Payment error:", error);
    throw error; // let slice handle failure
  }
};

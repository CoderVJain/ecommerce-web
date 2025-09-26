import axios from "axios";
import { API_BASE_URL} from "../../customer/config/api_config";



  
  export const createOrderService = async (reqData,jwt) => {
    const response = await axios.post(`${API_BASE_URL}/api/orders/`, reqData.address,
      {
      headers: {
        Authorization: `Bearer ${jwt}`,
        "Content-Type": "application/json",
      },
    }
    );

    if (response.data.id) {
      reqData.navigate({
        pathname: "/checkout",
        search: `step=3&order_id=${response.data.id}`,
      });
    }

    return response.data;
  };

  export const getOrderByIdService = async (orderId,jwt) => {
    const response = await axios.get(`${API_BASE_URL}/api/orders/${orderId}`,
      {
      headers: {
        Authorization: `Bearer ${jwt}`,
        "Content-Type": "application/json",
      },
    }
    );
    console.log(response.data);
    return response.data;
  };

  export const getUserOrdersService = async (jwt) => {
  const response = await axios.get(`${API_BASE_URL}/api/orders/user`, {
    headers: {
      Authorization: `Bearer ${jwt}`,
      "Content-Type": "application/json",
    },
  });
  return response.data;
};

  

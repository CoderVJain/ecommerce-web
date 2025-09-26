import axios from "axios";
import { API_BASE_URL } from "../../customer/config/api_config";



export const getUserCartService = async (jwt) => {
    const response = await axios.get(
    `${API_BASE_URL}/api/cart/`,
    {
      headers: {
        Authorization: `Bearer ${jwt}`,
        "Content-Type": "application/json",
      },
    });
    
    return response.data;
  }



export const addItemToCartService = async (reqData,jwt) => {
    const response = await axios.post(
       `${API_BASE_URL}/api/cart/add`,
       reqData,
    {
      headers: {
        Authorization: `Bearer ${jwt}`,
        "Content-Type": "application/json",
      },
    }
    )
    
    return response.data;
  }

  
 export const removerCartItemService = async (reqData,jwt) => {
    const response = await axios.delete(`${API_BASE_URL}/api/cart_items/${reqData}`,
      {
      headers: {
        Authorization: `Bearer ${jwt}`,
        "Content-Type": "application/json",
      },
    }
    );
    return response.data;
  }

  export const updateCartItemService = async (reqData,jwt) => {
    const response = await axios.put(`${API_BASE_URL}/api/cart_items/${reqData.cartItemId}`,reqData.data,
      {
      headers: {
        Authorization: `Bearer ${jwt}`,
        "Content-Type": "application/json",
      },
    }
    );
    return response.data;
  }




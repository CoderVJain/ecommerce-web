import axios from "axios";
import { API_BASE_URL } from "../../../customer/config/api_config";

export const getAllOrdersService = async (jwt) => {
  const response = await axios.get(`${API_BASE_URL}/api/admin/orders/`, {
    headers: {
      Authorization: `Bearer ${jwt}`,
      "Content-Type": "application/json",
    },
  });
  return response.data;
};

export const confirmOrderService = async (orderId, jwt) => {
  const response = await axios.put(`${API_BASE_URL}/api/admin/orders/${orderId}/confirmed`, {},{
    headers: {
      Authorization: `Bearer ${jwt}`,
      "Content-Type": "application/json",
    },
  });
  return response.data;
};

export const shipOrderService = async (orderId, jwt) => {
  const response = await axios.put(`${API_BASE_URL}/api/admin/orders/${orderId}/ship`, {},{
    headers: {
      Authorization: `Bearer ${jwt}`,
      "Content-Type": "application/json",
    },
  });
  return response.data;
};

export const deliverOrderService = async (orderId, jwt) => {
  const response = await axios.put(`${API_BASE_URL}/api/admin/orders/${orderId}/deliver`, {},{
    headers: {
      Authorization: `Bearer ${jwt}`,
      "Content-Type": "application/json",
    },
  });
  return response.data;
};


export const cancelOrderService = async (orderId, jwt) => {
  const response = await axios.put(`${API_BASE_URL}/api/admin/orders/${orderId}/cancel`, {},{
    headers: {
      Authorization: `Bearer ${jwt}`,
      "Content-Type": "application/json",
    },
  });
  return response.data;
};

export const deleteOrderService = async (orderId, jwt) => {
  const response = await axios.delete(`${API_BASE_URL}/api/admin/orders/${orderId}/delete`,{
    headers: {
      Authorization: `Bearer ${jwt}`,
      "Content-Type": "application/json",
    },
  });
  return response.data;
};
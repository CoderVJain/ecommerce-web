import axios from "axios";
import { API_BASE_URL } from '../../customer/config/api_config';

const API_URL = "api/addresses";

// ✅ Get all addresses
export const getAddressesService = async (jwt) => {
  const res = await axios.get(`${API_BASE_URL}/${API_URL}`, {
    headers: {
      Authorization: `Bearer ${jwt}`,
      "Content-Type": "application/json",
    },
  });
  return res.data;
};

// ✅ Save a new address
export const saveAddressService = async (address, jwt) => {
  const res = await axios.post(`${API_BASE_URL}/${API_URL}`, address, {
    headers: {
      Authorization: `Bearer ${jwt}`,
      "Content-Type": "application/json",
    },
  });
  return res.data;
};

import axios from "axios";
import { useSelector } from "react-redux";

export const API_BASE_URL = "https://ecommerce-backend-production-b580.up.railway.app/";

export const useAxios = () => {
  const { jwt } = useSelector((store) => store.auth);
  const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
      Authorization: `Bearer ${jwt}`,
      "Content-Type": "application/json",
    },
  });

  return api;
};

import axios from 'axios';
import { API_BASE_URL } from '../../customer/config/api_config';



// Register user
const registerUser = async (userData) => {
  const response = await axios.post(`${API_BASE_URL}/auth/signup`, userData);
  return response.data;
};

const registerAdmin = async (userData) => {
  const response = await axios.post(`${API_BASE_URL}/auth/admin/signup`, userData);
  return response.data;
};

// Login user
const login = async (userData) => {
  const response = await axios.post(`${API_BASE_URL}/auth/login`, userData);
  return response.data;
};

// Get user data
const getUser = async (jwt) => {
  const response = await axios.get(`${API_BASE_URL}/api/users/profile`, {
    headers: {
      Authorization: `Bearer ${jwt}`,
    },
  });
  return response.data;
};

// Logout user
const logout = async () => {
  localStorage.removeItem('jwt');
};

const authService = {
  registerUser,
  registerAdmin,
  login,
  getUser,
  logout,
};

export default authService;
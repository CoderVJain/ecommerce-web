// productService.js
import axios from "axios";
import { API_BASE_URL } from "../../customer/config/api_config";


export const findProduct = async (reqData, jwt) => {
  const {
    colors,
    sizes,
    minPrice,
    maxPrice,
    minDiscount,
    category,
    stock,
    sort,
    pageNumber,
    pageSize,
  } = reqData;

  const params = new URLSearchParams();

  if (category) params.append("category", category);
  if (colors?.length) {
    colors.forEach((c) => params.append("colors", c));
  }
  if (sizes?.length) {
    sizes.forEach((s) => params.append("sizes", s));
  }

  if (minPrice) params.append("minPrice", minPrice);
  if (maxPrice) params.append("maxPrice", maxPrice);
  if (minDiscount) params.append("minDiscount", minDiscount);
  if (stock) params.append("stock", stock);
  if (sort) params.append("sort", sort);
  if (pageNumber >= 0) params.append("pageNumber", pageNumber);
  if (pageSize) params.append("pageSize", pageSize);

  const response = await axios.get(
    `${API_BASE_URL}/api/products?${params.toString()}`,
    {
      headers: {
        Authorization: `Bearer ${jwt}`,
        "Content-Type": "application/json",
      },
    }
  );

  return response.data;
};

export const findProductById = async (productId, jwt) => {  

  const response = await axios.get(
    `${API_BASE_URL}/api/product/id/${productId}`,
    {
      headers: {
        Authorization: `Bearer ${jwt}`,
        "Content-Type": "application/json",
      },
    }
  );

  return response.data;
};

export const getFilters = async (category,jwt) => {
    
  const res = await axios.get(`${API_BASE_URL}/api/products/filters?category=${category}`, {
    headers: {
    Authorization: `Bearer ${jwt}`, 
      "Content-Type": "application/json",
    },
  });

  
  return res.data;
};
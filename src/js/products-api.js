import axios from 'axios';
import { BASE_URL, ENDPOINTS, LIMIT } from './constants';

axios.defaults.baseURL = BASE_URL;

export async function fetchAllCategories() {
  const response = await axios.get(ENDPOINTS.allCategories);

  return response.data;
}

export async function fetchAllProducts(currentPage) {
  const response = await axios.get(ENDPOINTS.allProducts, {
    params: {
      limit: LIMIT,
      skip: (currentPage - 1) * LIMIT,
    },
  });
  return response.data;
}

export async function fetchProductsByCategory(category) {
  const response = await axios.get(
    `${ENDPOINTS.productsByCategory}/${category}`
  );
  return response.data;
}

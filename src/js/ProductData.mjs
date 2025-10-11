// src/js/ProductData.mjs
import { convertToJson } from './utils.mjs';

// Base URL from environment variable (.env)
const baseURL = import.meta.env.VITE_SERVER_URL;

export default class ProductData {
  // Get all products for a category (tents, backpacks, etc.)
  async getData(category) {
    try {
      const response = await fetch(`${baseURL}products/search/${category}`);
      const data = await convertToJson(response);
      return data.Result; // API returns { Result: [...] }
    } catch (err) {
      console.error('Error fetching product data:', err);
      return [];
    }
  }

  // Get single product by ID
  async findProductById(id) {
    try {
      const response = await fetch(`${baseURL}product/${id}`);
      const data = await convertToJson(response);
      return data.Result;
    } catch (err) {
      console.error('Error fetching product details:', err);
      return null;
    }
  }
}

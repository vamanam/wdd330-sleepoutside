// src/js/ProductData.mjs
import { getLocalStorage, setLocalStorage } from "./utils.mjs";

const baseURL = "https://sleepoutside-api-production.up.railway.app"; // Default API

export default class ProductData {
  constructor(category) {
    this.category = category;
  }

  // Fetch all products from the API
  async getAllProducts() {
    try {
      const response = await fetch(`${baseURL}/products`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setLocalStorage("all-products", data);
      return data;
    } catch (error) {
      console.error("Error fetching all products:", error);
      // fallback: use cached data if available
      return getLocalStorage("all-products") || [];
    }
  }

  // Fetch products by category
  async getData(category) {
    try {
      const response = await fetch(`${baseURL}/products/category/${category}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setLocalStorage(`${category}-products`, data);
      return data;
    } catch (error) {
      console.error(`Error fetching products for ${category}:`, error);
      // fallback: use cached data if available
      return getLocalStorage(`${category}-products`) || [];
    }
  }

  // Find one product by its ID
  async findProductById(id) {
    try {
      const response = await fetch(`${baseURL}/product/${id}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.error(`Error fetching product with ID ${id}:`, error);
      return null;
    }
  }
}

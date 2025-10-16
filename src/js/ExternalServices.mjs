// src/js/ExternalServices.mjs

const baseURL = "../json/tents.json"; 
// 👆 You can replace this with your API endpoint or another JSON file path.

export default class ExternalServices {
  constructor() {
    this.dataSource = baseURL;
  }

  // 🔹 Get all products
  async getAllProducts() {
    try {
      const response = await fetch(this.dataSource);
      if (!response.ok) throw new Error("Network response was not ok");
      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching all products:", error);
      return [];
    }
  }

  // 🔹 Get products by category (tents, hammocks, etc.)
  async getData(category) {
    try {
      const response = await fetch(this.dataSource);
      if (!response.ok) throw new Error("Network response was not ok");
      const data = await response.json();
      const filtered = data.filter(item => 
        item.Category?.toLowerCase() === category.toLowerCase()
      );
      return filtered;
    } catch (error) {
      console.error(`Error fetching products for ${category}:`, error);
      return [];
    }
  }

  // 🔹 Get a single product by its Id
  async findProductById(id) {
    try {
      const response = await fetch(this.dataSource);
      if (!response.ok) throw new Error("Network response was not ok");
      const data = await response.json();
      return data.find(product => product.Id === id);
    } catch (error) {
      console.error("Error fetching product by ID:", error);
      return null;
    }
  }
}

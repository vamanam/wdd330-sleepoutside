// src/js/product-listing.js
import ProductData from './ProductData.js';
import ProductList from './ProductList.js';
import { loadHeaderFooter, getParam } from './utils.mjs';

// Load header and footer
loadHeaderFooter();

// Get the category name from the URL parameter
const category = getParam('category');

// Create a ProductData instance (no category in constructor anymore)
const dataSource = new ProductData();

// Select where to display the product list
const listElement = document.querySelector('.product-list');

// Create a ProductList instance and pass it the data
const myList = new ProductList(category, dataSource, listElement);

// Initialize to show the products
myList.init();

// Update page title to show which category is active
const categoryTitle = document.querySelector('#category-title');
if (categoryTitle && category) {
  categoryTitle.textContent = `Top Products: ${category.charAt(0).toUpperCase() + category.slice(1)}`;
}

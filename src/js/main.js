// Import the helper to load header and footer
import { loadHeaderFooter } from './utils.mjs';

// Load header and footer dynamically
loadHeaderFooter();

// Import product-related modules
import ExternalServices from './ProductData.mjs';
import ProductList from './ProductList.mjs';

// Create a data source for "tents"
const dataSource = new ExternalServices('tents');

// Select the product list container
const productListElement = document.querySelector('.product-list');

// Initialize and render the product list
if (productListElement) {
  const productList = new ProductList('tents', dataSource, productListElement);
  productList.init();
}

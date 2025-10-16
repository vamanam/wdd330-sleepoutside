import ExternalServices from './ProductData.mjs';
import { loadHeaderFooter } from "../utils.mjs";

loadHeaderFooter();

const dataSource = new ExternalServices('tents');

function addProductToCart(product) {
  // Get current cart
  let cart = JSON.parse(localStorage.getItem('so-cart'));
  // If cart is not an array, reset it to an empty array
  if (!Array.isArray(cart)) {
    cart = [];
  }
  cart.push(product);
  localStorage.setItem('so-cart', JSON.stringify(cart));
}
// add to cart button event handler
async function addToCartHandler(e) {
  const product = await dataSource.findProductById(e.target.dataset.id);
  addProductToCart(product);
}

// add listener to Add to Cart button
document
  .getElementById('addToCart')
  .addEventListener('click', addToCartHandler);

// src/js/product-detail.mjs
import ProductData from "./ProductData.mjs";
import { getLocalStorage, setLocalStorage, loadHeaderFooter } from "./utils.mjs";

loadHeaderFooter();

// Get the product ID from the query string (?product=123)
const params = new URLSearchParams(window.location.search);
const productId = params.get("product");

const dataSource = new ProductData();

// Load and display product details
async function renderProductDetails() {
  try {
    const product = await dataSource.findProductById(productId);

    if (!product) {
      document.querySelector("main").innerHTML = `<p>⚠️ Product not found.</p>`;
      return;
    }

    const container = document.querySelector("main");
    container.innerHTML = `
      <section class="product-detail">
        <img src="${product.Image}" alt="${product.Name}" class="product-image" />
        <div class="product-info">
          <h2>${product.Name}</h2>
          <p class="price">$${Number(product.FinalPrice).toFixed(2)}</p>
          <p>${product.Description || "No description available."}</p>
          <button id="addToCart" data-id="${product.Id}" class="btn-primary">Add to Cart</button>
        </div>
      </section>
    `;

    // Add event listener to Add to Cart button
    document.querySelector("#addToCart").addEventListener("click", () => addToCart(product));
  } catch (error) {
    console.error("Error loading product details:", error);
    document.querySelector("main").innerHTML = `<p>⚠️ Failed to load product details.</p>`;
  }
}

// Add item to cart in localStorage
function addToCart(product) {
  let cart = getLocalStorage("so-cart") || [];
  cart.push(product);
  setLocalStorage("so-cart", cart);
  alert(`${product.Name} added to your cart!`);
}

renderProductDetails();

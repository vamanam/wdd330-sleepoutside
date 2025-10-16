// src/js/product-listing.mjs
import ProductData from "./ProductData.mjs";
import { renderListWithTemplate, loadHeaderFooter } from "./utils.mjs";

loadHeaderFooter();

const dataSource = new ProductData();
const productListElement = document.querySelector(".product-list");
const categoryTitle = document.querySelector("#category-title");

// Get category from the URL (e.g. ?category=tents)
const params = new URLSearchParams(window.location.search);
const category = params.get("category") || "all";

// Load and display products
async function renderProducts() {
  try {
    let products;
    if (category && category !== "all") {
      categoryTitle.textContent = `Shop ${category}`;
      products = await dataSource.getData(category);
    } else {
      categoryTitle.textContent = "Top Products";
      products = await dataSource.getAllProducts();
    }

    if (!products || products.length === 0) {
      productListElement.innerHTML = `<p>No products found for "${category}".</p>`;
      return;
    }

    renderListWithTemplate(productTemplate, productListElement, products);
  } catch (error) {
    console.error("Error loading products:", error);
    productListElement.innerHTML = `<p>⚠️ Failed to load products. Please try again later.</p>`;
  }
}

// HTML template for each product
function productTemplate(product) {
  const li = document.createElement("li");
  li.classList.add("product-card");
  li.innerHTML = `
    <a href="./product_detail.html?product=${product.Id}">
      <img src="${product.Image}" alt="${product.Name}" />
      <h3>${product.Name}</h3>
      <p class="price">$${Number(product.FinalPrice).toFixed(2)}</p>
    </a>
  `;
  return li;
}

renderProducts();

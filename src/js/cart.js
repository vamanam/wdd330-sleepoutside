import { createElement } from 'react';
import { getLocalStorage } from './utils.mjs';
import { loadHeaderFooter } from "../utils.mjs";

loadHeaderFooter();

function renderCartContents() {
  const cartItems = getLocalStorage('so-cart') || []; // fallback if empty
  if (cartItems.length === 0) {
    document.querySelector('.product-list').innerHTML = '<p>Your cart is empty.</p>';
    return;
  }

  const htmlItems = cartItems.map((item) => cartItemTemplate(item));
  document.querySelector('.product-list').innerHTML = htmlItems.join('');
}

cartItems.forEach(item=> {
  createElement.insertAdjacentHTML('beforeend', productCardTemplate(item));
  
});
function cartItemTemplate(item) {
  return `
    <li class="cart-card divider">
      <a href="#" class="cart-card__image">
        <img src="${item.Image}" alt="${item.Name}" />
      </a>
      <a href="#">
        <h2 class="card__name">${item.Name}</h2>
      </a>
      <p class="cart-card__color">${item.Colors?.[0]?.ColorName || 'N/A'}</p>
      <p class="cart-card__quantity">qty: 1</p>
      <p class="cart-card__price">$${item.FinalPrice}</p>
    </li>
  `;
}

renderCartContents();

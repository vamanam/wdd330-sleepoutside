import { loadHeaderFooter } from "../utils.mjs";

loadHeaderFooter();

document.querySelector('#checkoutSubmit').addEventListener('click', (e) => {
    e.preventDefault();
    const form = document.querySelector('#checkoutForm');
    if (form.checkValidity()) {
        myCheckout.checkout();
    } else {
        form.reportValidity(); // show browser error messages
    }
});

// src/js/checkout.js
import CheckoutProcess from "./CheckoutProcess.mjs";

const checkout = new CheckoutProcess("so-cart", "#orderSummary");

checkout.init();
checkout.showItemsList();

document.querySelector("#checkoutForm").addEventListener("submit", (e) => {
  e.preventDefault();
  checkout.checkout(e.target);
});

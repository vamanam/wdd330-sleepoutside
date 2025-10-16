// src/js/CheckoutProcess.mjs
import { getLocalStorage } from "./utils.mjs";
import ExternalServices from "./ExternalServices.mjs";

export default class CheckoutProcess {
  constructor(key, outputSelector) {
    this.key = key; // usually "so-cart"
    this.outputSelector = outputSelector; // selector for where to render the order summary
    this.list = [];
    this.services = new ExternalServices();
  }

  init() {
    this.list = getLocalStorage(this.key) || [];
    this.calculateItemSummary();
  }

  // 🧾 Render order summary
  calculateItemSummary() {
    if (!this.list || this.list.length === 0) {
      document.querySelector(this.outputSelector).innerHTML =
        "<p>Your cart is empty.</p>";
      return;
    }

    let subtotal = 0;
    this.list.forEach(item => {
      // Defensive: ensure numeric price
      const price = Number(item.FinalPrice || item.price || 0);
      subtotal += price;
    });

    const shipping = 10.0; // base shipping (adjust as needed)
    const tax = subtotal * 0.06;
    const total = subtotal + shipping + tax;

    const summaryHTML = `
      <p>Items: ${this.list.length}</p>
      <p>Subtotal: $${subtotal.toFixed(2)}</p>
      <p>Shipping: $${shipping.toFixed(2)}</p>
      <p>Tax: $${tax.toFixed(2)}</p>
      <p><strong>Total: $${total.toFixed(2)}</strong></p>
    `; // <-- template literal properly closed here

    document.querySelector(this.outputSelector).innerHTML = summaryHTML;
  }

  // 🛒 Display cart items in checkout
  showItemsList() {
    if (!this.list || this.list.length === 0) {
      document.querySelector("#cartItems").innerHTML = "<li>Your cart is empty.</li>";
      return;
    }

    const cartItems = this.list
      .map(item => {
        // safeguard properties that might differ between datasets
        const img = item.Image || item.image || "/images/no-image.png";
        const name = item.Name || item.name || "Product";
        const price = Number(item.FinalPrice || item.price || 0).toFixed(2);

        return `
        <li class="cart-item">
          <img src="${img}" alt="${name}" />
          <div class="cart-item-info">
            <h3>${name}</h3>
            <p>$${price}</p>
          </div>
        </li>`;
      })
      .join("");

    document.querySelector("#cartItems").innerHTML = cartItems;
  }

  // 🧍‍♂️ Checkout form submission handler
  async checkout(formElement) {
    try {
      const formData = new FormData(formElement);
      const order = {
        orderDate: new Date().toISOString(),
        fname: formData.get("fname"),
        lname: formData.get("lname"),
        street: formData.get("address") || formData.get("street") || "",
        city: formData.get("city"),
        state: formData.get("state"),
        zip: formData.get("zip"),
        cardNumber: formData.get("cardNumber"),
        expiration: formData.get("expiration"),
        code: formData.get("cvv") || formData.get("code"),
        items: this.packageItems(this.list),
        orderTotal: (this._calculateTotal()).toFixed(2),
        shipping: 10,
        tax: (this._calculateTax()).toFixed(2)
      };

      console.log("Submitting order:", order);

      // If you have a backend checkout endpoint, call it here:
      // const result = await this.services.checkout(order);
      // For now, show success and clear cart:
      alert("Order submitted successfully!");
      localStorage.removeItem(this.key);
      formElement.reset();
      // Optionally redirect to success page if you created one:
      // window.location.href = '/checkout/success.html';
    } catch (err) {
      console.error("Checkout failed:", err);
      alert("Checkout failed. Please check the console for details.");
    }
  }

  // helper to convert items to a simpler package (matches server example)
  packageItems(items) {
    return (items || []).map(i => ({
      id: i.Id || i.id || i.sku || "",
      name: i.Name || i.name || "",
      price: Number(i.FinalPrice || i.price || 0),
      quantity: i.quantity || 1
    }));
  }

  // small helper to calculate totals (keeps logic in one place)
  _calculateTotal() {
    const subtotal = (this.list || []).reduce((sum, item) => {
      return sum + Number(item.FinalPrice || item.price || 0);
    }, 0);
    const shipping = 10.0;
    const tax = subtotal * 0.06;
    return subtotal + shipping + tax;
  }

  _calculateTax() {
    const subtotal = (this.list || []).reduce((sum, item) => {
      return sum + Number(item.FinalPrice || item.price || 0);
    }, 0);
    return subtotal * 0.06;
  }
}

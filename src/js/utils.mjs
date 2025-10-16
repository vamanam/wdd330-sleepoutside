
async function convertToJson(res) {
  const jsonResponse = await res.json(); // read the response body first
  if (res.ok) {
    return jsonResponse;
  } else {
    // pass a custom error object instead of a string
    throw { name: 'servicesError', message: jsonResponse };
  }
}

// wrapper for querySelector...returns matching element
export function qs(selector, parent = document) {
  return parent.querySelector(selector);
}
// or a more concise version if you are into that sort of thing:
// export const qs = (selector, parent = document) => parent.querySelector(selector);

// retrieve data from localstorage
export function getLocalStorage(key) {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : null;
}

// save data to local storage
export function setLocalStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}
// set a listener for both touchend and click
export function setClick(selector, callback) {
  qs(selector).addEventListener("touchend", (event) => {
    event.preventDefault();
    callback();
  });
  qs(selector).addEventListener("click", callback);
}

/* -------------------------------------------------------------------------- */
/* --------------------- NEW CODE FOR HEADER/FOOTER -------------------------- */
/* -------------------------------------------------------------------------- */

// This function renders a single template into a parent element.
export function renderWithTemplate(template, parentElement, data, callback) {
  // Clone the content of the template
  let clone = template.content.cloneNode(true);

  // If a callback exists, apply it to the clone
  if (callback) {
    clone = callback(clone, data);
  }

  // Insert the cloned template into the parent element
  parentElement.appendChild(clone);
}

// This function loads an HTML partial as a template
export async function loadTemplate(path) {
  const response = await fetch(path);
  const html = await response.text();
  const template = document.createElement('template');
  template.innerHTML = html;
  return template;
}

// This function loads and renders the header and footer
export async function loadHeaderFooter() {
  const headerElement = document.getElementById("main-header");
  const footerElement = document.getElementById("main-footer");

  const headerTemplate = await loadTemplate("/partials/header.html");
  const footerTemplate = await loadTemplate("/partials/footer.html");

  renderWithTemplate(headerTemplate, headerElement);
  renderWithTemplate(footerTemplate, footerElement);
}


export function alertMessage(message, scroll = true) {
  const alert = document.createElement('div');
  alert.classList.add('alert-message');
  alert.innerHTML = `<p>${message}</p>`;
  
  const main = document.querySelector('main');
  main.prepend(alert);

  if (scroll) window.scrollTo({ top: 0, behavior: 'smooth' });

  setTimeout(() => alert.remove(), 5000);
}


// utils.mjs
// Utility functions for Sleep Outside project

// Display an alert message on the page
export function alertMessage(message, scroll = true) {
  // Create a new div for the alert if it doesn't exist
  let alert = document.querySelector('.alert');
  if (!alert) {
    alert = document.createElement('div');
    alert.classList.add('alert');
    alert.style.position = 'fixed';
    alert.style.top = '20px';
    alert.style.left = '50%';
    alert.style.transform = 'translateX(-50%)';
    alert.style.backgroundColor = '#f44336'; // red
    alert.style.color = 'white';
    alert.style.padding = '10px 20px';
    alert.style.borderRadius = '5px';
    alert.style.zIndex = '1000';
    document.body.appendChild(alert);
  }

  // Set the message and show it
  alert.textContent = message;
  alert.style.display = 'block';

  // Optionally scroll to top
  if (scroll) window.scrollTo({ top: 0, behavior: 'smooth' });

  // Hide the message after 3 seconds
  setTimeout(() => {
    alert.style.display = 'none';
  }, 3000);
}

// Utility to get an element by selector
export function qs(selector) {
  return document.querySelector(selector);
}

// Utility to get multiple elements
export function qsa(selector) {
  return document.querySelectorAll(selector);
}

// Utility to get value from localStorage
export function getLocalStorage(key) {
  return JSON.parse(localStorage.getItem(key));
}

// Utility to set value in localStorage
export function setLocalStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

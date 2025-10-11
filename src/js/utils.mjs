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


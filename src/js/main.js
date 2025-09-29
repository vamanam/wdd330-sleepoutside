import ProductData from './ProductData.mjs';
import ProductList from './ProductList.mjs';
// Create a data source for tents
const dataSource = new ProductData('tents');
// Get the element where you want to render the product list (e.g., a <ul> or <div> with an id or class)
const productListElement = document.querySelector('.product-list'); // adjust selector as needed

// Create and initialize the product list
const productList = new ProductList('tents', dataSource, productListElement);
productList.init();


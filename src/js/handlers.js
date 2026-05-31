import { activeBtn, activeFirstBtn } from './helpers';
import {
  fetchAllCategories,
  fetchAllProducts,
  fetchProductsByCategory,
} from './products-api';
import {
  renderCategories,
  renderProducts,
  clearProducts,
} from './render-function';

export async function getCategories() {
  try {
    const data = await fetchAllCategories();
    renderCategories(['All', ...data]);
    activeFirstBtn();
  } catch (error) {
    console.log(error);
  }
}

export async function getProducts() {
  try {
    const data = await fetchAllProducts(1);
    renderProducts(data.products);
  } catch (error) {
    console.log(error);
  }
}

export async function getProductsByCategory(event) {
  if (event.target.nodeName !== 'BUTTON') {
    return;
  }
  const category = event.target.textContent;
  let data = null;
  activeBtn(event);
  try {
    if (category === 'All') {
      data = await fetchAllProducts(1);
    } else {
      data = await fetchProductsByCategory(category);
    }
    clearProducts();
    renderProducts(data.products);
  } catch (error) {
    console.log(error);
  }
}

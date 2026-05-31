import { refs } from './refs';

export function renderCategories(arr) {
  const markup = arr
    .map(
      el => `<li class="categories__item">
   <button class="categories__btn" type="button">${el}</button>
 </li>`
    )
    .join('');
  refs.categoryList.innerHTML = markup;
}

export function renderProducts(arr) {
  const markup = arr
    .map(
      el =>
        `<li class="products__item" data-id="${el.id}">
    <img class="products__image" src="${el.thumbnail}" alt="${el.title}"/>
    <p class="products__title">${el.title}</p>
    <p class="products__brand"><span class="products__brand--bold">Brand:</span>${el.brand}</p>
    <p class="products__category">Category:${el.category} </p>
    <p class="products__price">Price: ${el.price}$</p>
 </li>`
    )
    .join('');
  refs.productList.insertAdjacentHTML('beforeend', markup);
}

export function clearProducts() {
  refs.productList.innerHTML = '';
}

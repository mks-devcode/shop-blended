import { refs } from "./refs";

export function renderCategories(arr) {
    const markup = arr.map(el => `<li class="categories__item">
   <button class="categories__btn" type="button">${el}</button>
 </li>`).join('');
    refs.categoryList.innerHTML = markup;
};
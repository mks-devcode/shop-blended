import"./assets/styles-JE8YjOlG.js";import{a as s}from"./assets/vendor-N5iQpiFS.js";const a="https://dummyjson.com/",r={allProducts:"products",allCategories:"products/category-list"};async function c(){const t=await s.get(`${a}${r.allCategories}`);return console.log(t.data),t.data}const n={categoryList:document.querySelector(".categories")};function i(t){const o=t.map(e=>`<li class="categories__item">
   <button class="categories__btn" type="button">${e}</button>
 </li>`).join("");n.categoryList.innerHTML=o}async function l(){try{const t=await c();i(t)}catch(t){console.log(t)}}l();
//# sourceMappingURL=index.js.map

import"./assets/styles-JE8YjOlG.js";import{a as c}from"./assets/vendor-N5iQpiFS.js";function d(){const t=document.querySelector(".categories__btn");t&&t.classList.add("categories__btn--active")}function l(t){const s=document.querySelector(".categories__btn--active");s&&s.classList.remove("categories__btn--active"),t.target.classList.add("categories__btn--active")}const p="https://dummyjson.com/",r={allProducts:"products",allCategories:"products/category-list",productsByCategory:"products/category"},a=12;c.defaults.baseURL=p;async function g(){return(await c.get(r.allCategories)).data}async function n(t){return(await c.get(r.allProducts,{params:{limit:a,skip:(t-1)*a}})).data}async function y(t){return(await c.get(`${r.productsByCategory}/${t}`)).data}const o={categoryList:document.querySelector(".categories"),productList:document.querySelector(".products")};function _(t){const s=t.map(e=>`<li class="categories__item">
   <button class="categories__btn" type="button">${e}</button>
 </li>`).join("");o.categoryList.innerHTML=s}function i(t){const s=t.map(e=>`<li class="products__item" data-id="${e.id}">
    <img class="products__image" src="${e.thumbnail}" alt="${e.title}"/>
    <p class="products__title">${e.title}</p>
    <p class="products__brand"><span class="products__brand--bold">Brand:</span>${e.brand}</p>
    <p class="products__category">Category:${e.category} </p>
    <p class="products__price">Price: ${e.price}$</p>
 </li>`).join("");o.productList.insertAdjacentHTML("beforeend",s)}function f(){o.productList.innerHTML=""}async function m(){try{const t=await g();_(["All",...t]),d()}catch(t){console.log(t)}}async function b(){try{const t=await n(1);i(t.products)}catch(t){console.log(t)}}async function L(t){if(t.target.nodeName!=="BUTTON")return;const s=t.target.textContent;let e=null;l(t);try{s==="All"?e=await n(1):e=await y(s),f(),i(e.products)}catch(u){console.log(u)}}m();b();o.categoryList.addEventListener("click",L);
//# sourceMappingURL=index.js.map

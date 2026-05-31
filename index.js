import"./assets/styles-JE8YjOlG.js";import{a as r}from"./assets/vendor-N5iQpiFS.js";const n="https://dummyjson.com/",a={allProducts:"products",allCategories:"products/category-list"},c=12;r.defaults.baseURL=n;async function i(){return(await r.get(a.allCategories)).data}async function p(t){return(await r.get(a.allProducts,{params:{limit:c,skip:(t-1)*c}})).data}const e={categoryList:document.querySelector(".categories"),productList:document.querySelector(".products")};function d(t){const o=t.map(s=>`<li class="categories__item">
   <button class="categories__btn" type="button">${s}</button>
 </li>`).join("");e.categoryList.innerHTML=o}function u(t){const o=t.map(s=>`<li class="products__item" data-id="${s.id}">
    <img class="products__image" src="${s.thumbnail}" alt="${s.title}"/>
    <p class="products__title">${s.title}</p>
    <p class="products__brand"><span class="products__brand--bold">Brand:</span>${s.brand}</p>
    <p class="products__category">Category:${s.category} </p>
    <p class="products__price">Price: ${s.price}$</p>
 </li>`).join("");e.productList.insertAdjacentHTML("beforeend",o)}async function l(){try{const t=await i();d(t)}catch(t){console.log(t)}}async function g(){try{const t=await p(1);u(t.products)}catch(t){console.log(t)}}l();g();
//# sourceMappingURL=index.js.map

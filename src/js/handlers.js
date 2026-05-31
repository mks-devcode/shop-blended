import { fetchAllCategories, fetchAllProducts } from "./products-api"
import { renderCategories, renderProducts } from "./render-function"

export async function getCategories() {
    try {
        const data = await fetchAllCategories()
        renderCategories(data)
    } catch (error) {
        console.log(error)
    };
}

export async function getProducts(){
    try{
      const data = await fetchAllProducts(1)
      renderProducts(data.products)
    }catch(error){
        console.log(error);
        
    };
}
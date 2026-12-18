import { api } from "../../../config/apiAxiosInstance"

export const getAllProductApi = async (search) => {
    try {
        const url = search ? `/products/search?q=${search}` : "/products?limit=100"
        const res = await api.get(url);
        console.log("search data:", res.data)
        return res.data
    } catch (error) {
        console.log("Error in all product api", error)
    }
}

export const getProductsCategories = async() =>{
     try {
        const res = await api.get("/products/categories");
        return res.data
    } catch (error) {
        console.log("Error in all product api", error)
    }
}


export const getProductsByCategory = async(category) =>{
     try {
        const res = await api.get(`products/category/${category}`);
        return res.data
    } catch (error) {
        console.log("Error in all product api", error)
    }
}


import { useQuery } from "@tanstack/react-query"
import { getAllProductApi, getProductsByCategory, getProductsCategories } from "../api/productApi"
import { useEffect, useState } from "react";


export const useAllProducts = () =>{
     const [search, setSearch] = useState(null);
     const [debounceSearch, setDebounceSearch] = useState(null);

     useEffect(()=>{
       const timeOut = setTimeout(() => {
         setDebounceSearch(search)
        }, 1000);
      
        return ()=> clearTimeout(timeOut)
     }, [search])

     console.log(search)
     const {isPending, data, errors} = useQuery({
        queryKey: ["products", debounceSearch],
        queryFn: ()=> getAllProductApi(debounceSearch),
    })
    console.log("products data in tanstack query", data);
    return {
        data,
        isPending,
        errors,
        search,
        setSearch
    }
}

export const useAllCategories = () =>{
    return useQuery({
        queryKey: ["allcategories"],
        queryFn: getProductsCategories,
    });
};

export const useProductByCategory = () =>{
       const [category, setCategory] = useState();
        console.log("category wise products", category)
    const {data} = useQuery({
        queryKey: ["productsByCategory", category],
        queryFn:()=>getProductsByCategory(category),
    });

    return {
        data,
        category,
        setCategory
    }
}
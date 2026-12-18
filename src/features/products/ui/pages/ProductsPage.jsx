
import { useAllProducts, useProductByCategory } from "../../hooks/useProductsHook";
import ProductCard from "../components/ProductCard";
import FilterBar from "../components/FilterBar";

const ProductsPage = () => {
  const { data, isPending, error, search, setSearch } = useAllProducts();
  const {data:productByCategory, category, setCategory} = useProductByCategory();

  console.log("this is product by category", productByCategory);

  // Loading State
  // if (isPending) {
  //   return (
  //     <div className="flex min-h-[60vh] items-center justify-center">
  //       <p className="text-lg font-medium text-gray-600">
  //         Loading products...
  //       </p>
  //     </div>
  //   );
  // }

  // Error State
  // if (error) {
  //   return (
  //     <div className="flex min-h-[60vh] items-center justify-center px-4">
  //       <p className="text-center text-red-500">
  //         {error.message || "Something went wrong!"}
  //       </p>
  //     </div>
  //   );
  // }

  const products = category && category !== "all" ? productByCategory?.products || [] : data?.products || [];

  return (
    <main className="mx-auto w-full max-w-7xl px-3 py-6 sm:px-6 sm:py-8 lg:px-8">

      {/* Page Heading */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          Our Products
        </h1>

        <p className="mt-2 text-sm text-gray-500 sm:text-base">
          Explore our latest collection.
        </p>
      </div>
       <FilterBar search={search} setSearch={setSearch} category={category} setCategory={setCategory} />
      {/* Empty State */}
      {products.length === 0 ? (
        <p className="py-16 text-center text-gray-500">
          No products found.
        </p>
      ) : (

        /* Products Grid */
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">

          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>
      )}

    </main>
  );
};

export default ProductsPage;

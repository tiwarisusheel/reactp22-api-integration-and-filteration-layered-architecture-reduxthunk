
import { Search } from "lucide-react";
import { useAllCategories } from "../../hooks/useProductsHook";

const FilterBar = ({search, setSearch, category, setCategory}) => {
  
  const {data, isPending, error} = useAllCategories();

  //  console.log("all categories", data);

   if(isPending) return <h1>Loading categories.....</h1>

  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

      {/* Search Bar */}
      <div className="relative w-full sm:flex-1">
        <Search
          size={20}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
          type="text"
          placeholder="Search products..."
          className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {/* Category Dropdown */}
      <div className="w-full sm:w-52">
        <select
          value={category}
          onChange={(e)=>{setCategory(e.target.value)}}
          className="w-full cursor-pointer rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        >
          <option value="all">All Categories</option>

          {data.map((category) => (
            <option key={category.slug} value={category.slug}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

    </div>
  );
};

export default FilterBar;

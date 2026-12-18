
import { ShoppingCart, Star } from "lucide-react";

const ProductCard = ({ product }) => {
  const {
    title,
    brand,
    price,
    discountPercentage,
    rating,
    thumbnail,
    availabilityStatus,
  } = product;

  const discountedPrice = (
    price - (price * discountPercentage) / 100
  ).toFixed(2);

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Product Image */}
      <div className="relative flex aspect-square max-h-64 items-center justify-center bg-gray-50 p-3 sm:p-4">

        <img
          src={thumbnail}
          alt={title}
          loading="lazy"
          className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
        />

        <span className="absolute left-2 top-2 rounded-md bg-red-500 px-2 py-1 text-[10px] font-semibold text-white sm:left-3 sm:top-3 sm:text-xs">
          {discountPercentage}% OFF
        </span>
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col gap-2 p-3 sm:gap-3 sm:p-4">

        <p className="text-[10px] font-medium uppercase tracking-wide text-gray-500 sm:text-xs">
          {brand}
        </p>

        <h3 className="line-clamp-2 min-h-10 text-sm font-semibold text-gray-800 sm:min-h-12 sm:text-base">
          {title}
        </h3>

        {/* Price */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-base font-bold text-gray-900 sm:text-lg">
            ${discountedPrice}
          </span>

          <span className="text-xs text-gray-400 line-through sm:text-sm">
            ${price}
          </span>
        </div>

        {/* Rating and Availability */}
        <div className="flex flex-wrap items-center justify-between gap-2">

          <div className="flex items-center gap-1 text-yellow-500">
            <Star size={15} fill="currentColor" />
            <span className="text-xs font-medium text-gray-700 sm:text-sm">
              {rating}
            </span>
          </div>

          <span
            className={`text-[10px] font-medium sm:text-xs ${
              availabilityStatus === "In Stock"
                ? "text-green-600"
                : "text-red-500"
            }`}
          >
            {availabilityStatus}
          </span>
        </div>

        {/* Add to Cart */}
        <button
          disabled={availabilityStatus !== "In Stock"}
          className="mt-auto flex w-full items-center justify-center gap-2 rounded-lg bg-black px-2 py-2 text-xs font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-400 sm:px-4 sm:py-2.5 sm:text-sm"
        >
          <ShoppingCart size={16} />
          Add to Cart
        </button>

      </div>
    </div>
  );
};

export default ProductCard;

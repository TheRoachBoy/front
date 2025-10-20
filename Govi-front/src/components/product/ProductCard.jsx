import React from "react";

const ProductCard = ({ title, image, oldPrice, newPrice, currency, expDate, seller, rating, reviews, inStock, discount, location }) => (
  <article className="group w-full max-w-sm bg-white/90 backdrop-blur-sm rounded-2xl shadow-md border border-gray-200/50 hover:shadow-2xl hover:border-emerald-200 transition-all duration-500 flex flex-col mx-auto overflow-hidden hover:-translate-y-2">
    {/* Image container with overlay effects */}
    <div className="relative overflow-hidden">
      <div
        className="h-48 sm:h-52 md:h-60 bg-gradient-to-br from-gray-100 to-gray-200 bg-center bg-no-repeat bg-contain rounded-t-2xl group-hover:scale-110 transition-transform duration-700"
        style={{ backgroundImage: `url(${image})` }}
        role="img"
        aria-label={title}
      />
      
      {/* Floating badges */}
      <div className="absolute top-3 left-3 flex flex-col gap-2">
        {discount && (
          <span className="text-xs font-bold bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-full px-3 py-1.5 shadow-lg animate-pulse">
            -{discount}%
          </span>
        )}
        <span
          className={`text-xs font-semibold rounded-full px-3 py-1.5 shadow-md ${
            inStock 
              ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white" 
              : "bg-gray-300 text-gray-600"
          }`}
        >
          {inStock ? "In Stock" : "Out of Stock"}
        </span>
      </div>
    </div>

    <div className="p-5 sm:p-6 flex flex-col flex-grow space-y-3">
      <h3 className="font-bold text-gray-900 text-lg sm:text-xl line-clamp-2 group-hover:text-emerald-700 transition-colors duration-300">
        {title}
      </h3>
      
      <div className="flex items-center justify-between text-sm text-gray-600">
        <p className="truncate">
          by <span className="text-emerald-700 font-semibold">{seller}</span>
        </p>
        <div className="flex items-center gap-1 text-amber-400 font-semibold">
          <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span>{rating}</span>
          <span className="text-gray-500 font-normal">({reviews})</span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-2 text-sm text-gray-600">
        <p className="truncate flex items-center gap-2">
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="font-medium truncate">{location}</span>
        </p>
        <p className="text-emerald-700 font-medium flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Best Before: {expDate}
        </p>
      </div>
      
      <div className="flex items-baseline gap-3 py-2">
        <span className="text-2xl font-bold text-emerald-700">
          {currency}{newPrice}
        </span>
        {oldPrice && (
          <span className="text-gray-400 line-through text-lg">
            {currency}{oldPrice}
          </span>
        )}
      </div>
      
      <button
        disabled={!inStock}
        className={`mt-auto py-3 px-6 rounded-md font-semibold text-white transition-all duration-200 w-full ${
          inStock 
            ? "bg-green-600 hover:bg-green-700" 
            : "bg-gray-400 cursor-not-allowed opacity-60"
        }`}
      >
        {inStock ? "Add to Cart" : "Out of Stock"}
      </button>
    </div>
  </article>
);

export default ProductCard;
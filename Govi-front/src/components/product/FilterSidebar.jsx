import React from "react";

const FilterSidebar = ({
  categories,
  priceRanges,
  selectedCategory,
  selectedPriceRange,
  onCategoryChange,
  onPriceChange,
  onClear,
}) => (
  <div className="h-full overflow-y-auto bg-gradient-to-br from-slate-50 to-blue-50 p-6 rounded-xl">
    <h2 className="text-3xl font-bold mb-8 text-black  bg-clip-text ">
      Filters
    </h2>
    
    <div className="mb-8 space-y-3">
      <label className="block font-semibold text-gray-700 text-sm uppercase tracking-wider">
        Category
      </label>
      <select
        value={selectedCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="w-full p-4 bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 transition-all duration-300 shadow-sm hover:shadow-md text-gray-700 font-medium"
      >
        {categories.map((cat, idx) => (
          <option key={idx} value={cat}>
            {cat}
          </option>
        ))}
      </select>
    </div>
    
    <div className="mb-10 space-y-3">
      <label className="block font-semibold text-gray-700 text-sm uppercase tracking-wider">
        Price Range
      </label>
      <select
        value={selectedPriceRange}
        onChange={(e) => onPriceChange(e.target.value)}
        className="w-full p-4 bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 transition-all duration-300 shadow-sm hover:shadow-md text-gray-700 font-medium"
      >
        {priceRanges.map((price, idx) => (
          <option key={idx} value={price}>
            {price}
          </option>
        ))}
      </select>
    </div>
    
    <button
      onClick={onClear}
      className="w-full py-4 px-6 bg-green-500 hover:from-emerald-600 hover:to-teal-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 active:scale-95"
    >
      Clear All Filters
    </button>
  </div>
);

export default FilterSidebar;
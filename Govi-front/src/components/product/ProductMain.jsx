import React, { useState } from "react";
import ProductGrid from "./ProductGrid.jsx";
import FilterSidebar from "./FilterSidebar.jsx";
import SortDropdown from "./SortDropdown.jsx";
import ProductDetail from "./ProductDetail.jsx";

const categories = ["All", "Fruits", "Vegetables"];
const priceRanges = ["All", "Under Rs. 100", "Rs. 100-300", "Above Rs. 300"];
const sortOptions = [
  { value: "newest", label: "Newest First" },
  { value: "low-high", label: "Price: Low to High" },
  { value: "high-low", label: "Price: High to Low" },
];

export default function ProductMain() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPrice, setSelectedPrice] = useState("All");
  const [selectedSort, setSelectedSort] = useState("newest");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleClearFilters = () => {
    setSelectedCategory("All");
    setSelectedPrice("All");
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 flex flex-col lg:flex-row overflow-hidden">
      {/* 🧭 Mobile Filter Toggle */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden fixed top-20 left-4 z-40 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 p-3 rounded-xl text-white shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300 font-semibold flex items-center gap-2"
        aria-label="Toggle Filters"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.707A1 1 0 013 7V4z"
          />
        </svg>
        Filters
      </button>

      {/* 🖼 Overlay (for mobile sidebar) */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-20"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* 🧱 Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full bg-white/95 backdrop-blur-md shadow-xl z-30 p-6 w-72 sm:w-80 transform transition-transform duration-500 ease-in-out border-r border-gray-200
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0 lg:relative lg:flex-shrink-0 lg:w-80 lg:bg-white/80`}
      >
        <FilterSidebar
          categories={categories}
          priceRanges={priceRanges}
          selectedCategory={selectedCategory}
          selectedPriceRange={selectedPrice}
          onCategoryChange={setSelectedCategory}
          onPriceChange={setSelectedPrice}
          onClear={handleClearFilters}
        />
      </div>

      {/* 🛒 Main Content */}
      <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 lg:py-8 mt-[90px] lg:mt-0">
        {/* ↑ ADDED margin-top so content clears navbar height */}

        {/* Header section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-8 gap-4 sm:gap-6">
          <div className="flex flex-col w-full sm:w-auto text-center sm:text-left">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
              Fresh Products
            </h1>
            <p className="text-gray-600 text-sm sm:text-base">
              Discover quality products at great prices
            </p>
          </div>

          <div className="w-full sm:w-auto flex justify-center sm:justify-end">
            <SortDropdown
              options={sortOptions}
              selected={selectedSort}
              onChange={setSelectedSort}
            />
          </div>
        </div>

        {/* Product Grid */}
        <div className="w-full">
          <ProductGrid />
        </div>
      </main>
    </div>
  );
}

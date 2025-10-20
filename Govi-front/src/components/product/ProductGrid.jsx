import React from "react";
import ProductCard from "./ProductCard.jsx";
import products from "../../data/ProductsData.js";

const ProductGrid = () => (
  <section className="w-full max-w-7xl mx-auto">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 px-4 sm:px-6 py-8">
      {products.map(product => (
        <ProductCard key={product.id} {...product} />
      ))}
    </div>
  </section>
);

export default ProductGrid;
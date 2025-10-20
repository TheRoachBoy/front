import React from "react";
import products from "../../data/ProductsData.js";

const ProductDetail = ({ productId = 1 }) => {
  const product = products.find(p => p.id === productId) || products[0];

  return (
    <section className="w-full max-w-6xl mx-auto bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-200/50 overflow-hidden mt-8">
      <div className="flex flex-col lg:flex-row">
        {/* Image section */}
        <div className="lg:w-2/5 p-6 lg:p-8">
          <div
            className="w-full h-64 sm:h-80 lg:h-96 bg-gradient-to-br from-gray-100 to-gray-200 bg-contain bg-center bg-no-repeat rounded-2xl shadow-inner"
            style={{ backgroundImage: `url(${product.image})` }}
          />
        </div>
        
        {/* Content section */}
        <div className="flex-1 p-6 lg:p-8 space-y-6">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 leading-tight">
              {product.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <div className="flex items-center gap-2 bg-amber-50 px-4 py-2 rounded-full">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className={`w-5 h-5 ${i < product.rating ? 'fill-current' : 'fill-gray-300'}`} viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="font-semibold text-gray-700">{product.rating}</span>
                <span className="text-gray-500">({product.reviews} reviews)</span>
              </div>
            </div>
          </div>
          
          {/* Price section */}
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-2xl border border-emerald-100">
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <span className="text-3xl lg:text-4xl font-bold text-emerald-700">
                {product.currency}{product.newPrice}
              </span>
              {product.oldPrice && (
                <span className="line-through text-gray-400 text-xl font-medium">
                  {product.currency}{product.oldPrice}
                </span>
              )}
              {product.discount && (
                <span className="bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-full px-4 py-2 text-sm font-bold shadow-lg">
                  {product.discount}% OFF
                </span>
              )}
            </div>
          </div>
          
          {/* Product details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-xl">
              <h3 className="font-semibold text-gray-700 mb-2">Seller Information</h3>
              <p className="text-gray-900 font-bold">{product.seller}</p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-xl">
              <h3 className="font-semibold text-gray-700 mb-2">Location</h3>
              <p className="text-gray-900 font-bold">{product.location}</p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-xl">
              <h3 className="font-semibold text-gray-700 mb-2">Availability</h3>
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${
                product.inStock 
                  ? "bg-green-100 text-green-800" 
                  : "bg-red-100 text-red-800"
              }`}>
                {product.inStock ? "In Stock" : "Out of Stock"}
              </span>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-xl">
              <h3 className="font-semibold text-gray-700 mb-2">Best Before</h3>
              <p className="text-emerald-700 font-bold">{product.expDate}</p>
            </div>
          </div>
          
          {/* Action button */}
          <button
            disabled={!product.inStock}
            className={`w-full py-3 px-6 rounded-md font-semibold text-white transition-all duration-200 ${
              product.inStock
                ? "bg-green-600 hover:bg-green-700"
                : "bg-gray-400 cursor-not-allowed opacity-60"
            }`}
          >
            {product.inStock ? "Add to Cart" : "Out of Stock"}
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductDetail;
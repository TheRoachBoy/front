// src/components/famer_dashboard/MyProducts.jsx
import React, { useState } from 'react';
import { Plus, Edit3, Trash2, Eye, Save, X } from 'lucide-react';

const MyProducts = () => {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Fresh Organic Tomatoes',
      description: 'Farm-fresh organic tomatoes grown without pesticides',
      category: 'vegetables',
      unit: 'kg',
      price: 250,
      stock: 45,
      stockStatus: 'active',
      views: 1240,
      orders: 56,
      revenue: 14000,
      image: '🍅',
      bgColor: 'bg-red-100'
    },
    {
      id: 2,
      name: 'Green Bell Peppers',
      description: 'Fresh green bell peppers perfect for cooking',
      category: 'vegetables',
      unit: 'kg',
      price: 180,
      stock: 0,
      stockStatus: 'out-of-stock',
      views: 890,
      orders: 23,
      revenue: 4140,
      image: '🫑',
      bgColor: 'bg-green-100'
    },
    {
      id: 3,
      name: 'Fresh Cucumbers',
      description: 'Crisp and fresh cucumbers, locally grown',
      category: 'vegetables',
      unit: 'kg',
      price: 120,
      stock: 78,
      stockStatus: 'active',
      views: 567,
      orders: 34,
      revenue: 4080,
      image: '🥒',
      bgColor: 'bg-green-100'
    }
  ]);

  const [editingProduct, setEditingProduct] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [viewingProduct, setViewingProduct] = useState(null);
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    category: 'vegetables',
    unit: 'kg',
    price: '',
    stock: '',
    image: '🥕',
    bgColor: 'bg-orange-100'
  });

  const handleAddProduct = () => setShowAddForm(true);
  const handleSaveNewProduct = () => {
    if (newProduct.name && newProduct.price && newProduct.stock) {
      const product = {
        ...newProduct,
        id: Date.now(),
        price: parseInt(newProduct.price),
        stock: parseInt(newProduct.stock),
        stockStatus: parseInt(newProduct.stock) > 0 ? 'active' : 'out-of-stock',
        views: 0,
        orders: 0,
        revenue: 0
      };
      setProducts([...products, product]);
      setNewProduct({
        name: '',
        description: '',
        category: 'vegetables',
        unit: 'kg',
        price: '',
        stock: '',
        image: '🥕',
        bgColor: 'bg-orange-100'
      });
      setShowAddForm(false);
      alert('Product added successfully!');
    } else {
      alert('Please fill in all required fields');
    }
  };
  const handleCancelAdd = () => {
    setShowAddForm(false);
    setNewProduct({
      name: '',
      description: '',
      category: 'vegetables',
      unit: 'kg',
      price: '',
      stock: '',
      image: '🥕',
      bgColor: 'bg-orange-100'
    });
  };

  const handleEditProduct = (product) => setEditingProduct({ ...product });
  const handleSaveEdit = () => {
    setProducts(products.map(p =>
      p.id === editingProduct.id
        ? { ...editingProduct, stockStatus: editingProduct.stock > 0 ? 'active' : 'out-of-stock' }
        : p
    ));
    setEditingProduct(null);
    alert('Product updated successfully!');
  };
  const handleCancelEdit = () => setEditingProduct(null);

  const handleDeleteProduct = (id, name) => {
    if (window.confirm(`Delete "${name}"?`)) {
      setProducts(products.filter(p => p.id !== id));
      alert('Product deleted successfully!');
    }
  };

  const handleViewProduct = (product) => {
    setViewingProduct(product);
    setProducts(products.map(p =>
      p.id === product.id ? { ...p, views: p.views + 1 } : p
    ));
  };
  const handleCloseView = () => setViewingProduct(null);

  const getStatusBadge = (status) => {
    return status === 'active' ? (
      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
        Active
      </span>
    ) : (
      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
        Out of Stock
      </span>
    );
  };

  const getStockColor = (stock) => stock === 0 ? 'text-red-500' : 'text-green-500';

  if (viewingProduct) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-2xl p-6 sm:p-8 max-w-md sm:max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Product Details</h2>
            <button onClick={handleCloseView} className="p-2 hover:bg-gray-100 rounded-lg">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center space-x-0 sm:space-x-6 space-y-4 sm:space-y-0 mb-6">
            <div className={`w-24 h-24 ${viewingProduct.bgColor} rounded-2xl flex items-center justify-center text-4xl`}>
              {viewingProduct.image}
            </div>
            <div className="text-center sm:text-left">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{viewingProduct.name}</h3>
              <p className="text-gray-600 mb-2">{viewingProduct.description}</p>
              {getStatusBadge(viewingProduct.stockStatus)}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            <div>
              <p className="text-sm text-gray-500 mb-1">Price</p>
              <p className="text-xl font-bold text-gray-900">Rs. {viewingProduct.price}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Stock</p>
              <p className={`text-xl font-bold ${getStockColor(viewingProduct.stock)}`}>
                {viewingProduct.stock} {viewingProduct.unit}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Total Views</p>
              <p className="text-xl font-semibold text-gray-900">{viewingProduct.views}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Total Orders</p>
              <p className="text-xl font-semibold text-gray-900">{viewingProduct.orders}</p>
            </div>
            <div className="col-span-2">
              <p className="text-sm text-gray-500 mb-1">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">Rs. {viewingProduct.revenue.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 sm:px-6 md:px-12 py-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 space-y-4 sm:space-y-0">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">My Products ({products.length})</h1>
        <button onClick={handleAddProduct} className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium text-sm">
          <Plus className="w-4 h-4" />
          <span>Add Product</span>
        </button>
      </div>

      {/* Products List */}
      <div className="space-y-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-2xl p-4 sm:p-6 md:p-8 shadow-sm border border-gray-100">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
              <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 flex-1 w-full">
                <div className={`w-16 h-16 sm:w-20 sm:h-20 ${product.bgColor} rounded-2xl flex items-center justify-center text-2xl sm:text-3xl`}>
                  {product.image}
                </div>
                <div className="flex-1 w-full">
                  <div className="flex flex-col sm:flex-row justify-between mb-4 space-y-4 sm:space-y-0">
                    <div>
                      {editingProduct && editingProduct.id === product.id ? (
                        <div className="space-y-2">
                          <input type="text" value={editingProduct.name} onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })} className="text-lg font-bold bg-gray-50 border border-gray-300 rounded px-2 py-1 w-full" />
                          <textarea value={editingProduct.description} onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })} className="text-gray-600 bg-gray-50 border border-gray-300 rounded px-2 py-1 w-full text-sm" />
                        </div>
                      ) : (
                        <>
                          <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-1">{product.name}</h3>
                          <p className="text-gray-600 mb-2 text-sm">{product.description}</p>
                        </>
                      )}
                      <div className="flex flex-wrap gap-4 text-xs sm:text-sm text-gray-500">
                        <span>Category: {product.category}</span>
                        <span>Unit: {product.unit}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getStatusBadge(product.stockStatus)}
                      {editingProduct && editingProduct.id === product.id ? (
                        <>
                          <button onClick={handleSaveEdit} className="p-2 text-green-600 hover:text-green-800">
                            <Save className="w-4 h-4" />
                          </button>
                          <button onClick={handleCancelEdit} className="p-2 text-gray-400 hover:text-gray-600">
                            <X className="w-4 h-4" />
                          </button>
                        </>
                      ) : (
                        <>
                          <button onClick={() => handleEditProduct(product)} className="p-2 text-gray-400 hover:text-gray-600">
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleDeleteProduct(product.id, product.name)} className="p-2 text-red-400 hover:text-red-600">
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleViewProduct(product)} className="p-2 text-gray-400 hover:text-gray-600">
                            <Eye className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 text-sm sm:text-base">
                    <div><p className="text-gray-500 mb-1">Price</p><p className="font-bold text-gray-900">Rs. {product.price}</p></div>
                    <div><p className="text-gray-500 mb-1">Stock</p><p className={`font-bold ${getStockColor(product.stock)}`}>{product.stock} kg</p></div>
                    <div><p className="text-gray-500 mb-1">Views</p><p className="font-semibold text-gray-900">{product.views}</p></div>
                    <div><p className="text-gray-500 mb-1">Orders</p><p className="font-semibold text-gray-900">{product.orders}</p></div>
                    <div><p className="text-gray-500 mb-1">Revenue</p><p className="font-bold text-gray-900">Rs. {product.revenue.toLocaleString()}</p></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyProducts;

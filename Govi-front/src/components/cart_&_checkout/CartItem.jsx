import React, { useState } from "react";

const ShoppingCart = () => {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: "Premium Basmati Rice", brand: "Golden Harvest", price: 180, quantity: 2, image: "🌽" },
    { id: 2, name: "Fresh Carrots Bundle", brand: "Sunrise Farms", price: 120, quantity: 2, image: "🥕" },
  ]);

  const updateQuantity = (id, value) => {
    if (value < 1) return;
    setCartItems(items =>
      items.map(item => (item.id === id ? { ...item, quantity: value } : item))
    );
  };

  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = cartItems.length ? 50 : 0;
  const total = subtotal + deliveryFee;

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-6">Shopping Cart ({cartItems.length} items)</h2>

      <div className="space-y-4">
        {cartItems.map(item => (
          <div key={item.id} className="flex items-center justify-between border rounded-lg p-4">
            {/* Left: Image */}
            <div className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded-md text-2xl">
              {item.image}
            </div>

            {/* Center: Name, brand, price */}
            <div className="flex-1 mx-4">
              <h3 className="font-medium">{item.name}</h3>
              <p className="text-gray-500 text-sm">by {item.brand}</p>
              <p className="text-gray-700 font-semibold text-sm">Rs. {item.price} each</p>
            </div>

            {/* Right: Quantity + Remove */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center border rounded">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="px-2 py-1"
                >
                  -
                </button>
                <span className="px-3">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="px-2 py-1"
                >
                  +
                </button>
              </div>
              <p className="font-bold">Rs. {item.price * item.quantity}</p>
              <button
                onClick={() => removeItem(item.id)}
                className="text-red-600 text-sm"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="border-t mt-6 pt-4 space-y-2">
        <div className="flex justify-between">
          <span className="text-gray-600">Subtotal:</span>
          <span className="font-semibold">Rs. {subtotal}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Delivery Fee:</span>
          <span className="font-semibold">Rs. {deliveryFee}</span>
        </div>
        <div className="flex justify-between font-bold text-lg border-t pt-2">
          <span>Total:</span>
          <span>Rs. {total}</span>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-4 mt-4">
        <button className="flex-1 border border-gray-300 py-2 rounded-md hover:bg-gray-100">
          Continue Shopping
        </button>
        <button className="flex-1 bg-green-600 text-white py-2 rounded-md hover:bg-green-700">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default ShoppingCart;

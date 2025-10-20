import React, { useState } from 'react';
import { Phone, User, MessageCircle, FileText, Check } from 'lucide-react';

const OrdersPage = () => {
  const [orders, setOrders] = useState([
    {
      id: 'ORD-001',
      orderDate: '2024-01-15',
      customerName: 'Dhanushka',
      customerPhone: '+94 98765 43210',
      totalAmount: 850,
      status: 'Delivered',
      items: [
        { name: 'Fresh Tomatoes', emoji: '🍅', quantity: 2, price: 250, total: 500 },
        { name: 'Organic Bananas', emoji: '🍌', quantity: 1, price: 60, total: 60 }
      ],
      progress: [
        { step: 'Placed', completed: true, timestamp: '2024-01-15 at 10:30 AM' },
        { step: 'Confirmed', completed: true, timestamp: '2024-01-15 at 11:15 AM' },
        { step: 'Packed', completed: true, timestamp: '2024-01-16 at 09:00 AM' },
        { step: 'Shipped', completed: true, timestamp: '2024-01-16 at 02:30 PM' },
        { step: 'Delivered', completed: true, timestamp: '2024-01-17 at 04:45 PM' }
      ]
    },
    {
      id: 'ORD-003',
      orderDate: '2024-01-20',
      customerName: 'Umega',
      customerPhone: '+94 76543 21098',
      totalAmount: 480,
      status: 'Confirmed',
      items: [
        { name: 'Fresh Carrots', emoji: '🥕', quantity: 2, price: 120, total: 240 },
        { name: 'Fresh Spinach', emoji: '🥬', quantity: 3, price: 80, total: 240 }
      ],
      progress: [
        { step: 'Placed', completed: true, timestamp: '2024-01-20 at 09:15 AM' },
        { step: 'Confirmed', completed: true, timestamp: '2024-01-20 at 10:00 AM' },
        { step: 'Packed', completed: false, timestamp: null },
        { step: 'Shipped', completed: false, timestamp: null },
        { step: 'Delivered', completed: false, timestamp: null }
      ]
    }
  ]);

  const [filterStatus, setFilterStatus] = useState('All Orders');

  const statusOptions = [
    'All Orders', 'Placed', 'Confirmed', 'Packed', 'Shipped', 'Delivered', 'Cancelled'
  ];

  const getStatusBadge = (status) => {
    const statusColors = {
      'Delivered': 'bg-green-100 text-green-800',
      'Confirmed': 'bg-orange-100 text-orange-800',
      'Packed': 'bg-blue-100 text-blue-800',
      'Shipped': 'bg-purple-100 text-purple-800',
      'Placed': 'bg-yellow-100 text-yellow-800',
      'Cancelled': 'bg-red-100 text-red-800'
    };

    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${statusColors[status] || 'bg-gray-100 text-gray-800'}`}>
        {status}
      </span>
    );
  };

  const handleContactCustomer = (name, phone) => {
    const message = `Hello ${name}, this is regarding your recent order. We wanted to update you on the status.`;
    const url = `https://wa.me/${phone.replace(/\s+/g, '').replace('+', '')}?text=${encodeURIComponent(message)}`;
    if (window.confirm(`Contact ${name} via WhatsApp?`)) window.open(url, '_blank');
  };

  const handleGenerateInvoice = (order) => {
    console.log('Generating invoice:', order);
    alert(`Invoice generated for ${order.id}!\nCustomer: ${order.customerName}\nTotal: Rs. ${order.totalAmount}`);
  };

  const handleMarkAsPacked = (orderId) => {
    setOrders(prev => prev.map(order => {
      if (order.id === orderId) {
        const updatedProgress = order.progress.map(step => {
          if (step.step === 'Packed') {
            return {
              ...step,
              completed: true,
              timestamp: new Date().toLocaleString('en-US', {
                year: 'numeric', month: '2-digit', day: '2-digit',
                hour: '2-digit', minute: '2-digit', hour12: true
              }).replace(',', ' at')
            };
          }
          return step;
        });
        return { ...order, status: 'Packed', progress: updatedProgress };
      }
      return order;
    }));
    alert(`Order ${orderId} marked as Packed!`);
  };

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    const statusFlow = ['Placed', 'Confirmed', 'Packed', 'Shipped', 'Delivered'];
    const newIndex = statusFlow.indexOf(newStatus);

    setOrders(prev => prev.map(order => {
      if (order.id === orderId) {
        const updatedProgress = order.progress.map((step, idx) => {
          if (idx <= newIndex) {
            return {
              ...step,
              completed: true,
              timestamp: step.timestamp || new Date().toLocaleString('en-US', {
                year: 'numeric', month: '2-digit', day: '2-digit',
                hour: '2-digit', minute: '2-digit', hour12: true
              }).replace(',', ' at')
            };
          }
          return step;
        });
        return { ...order, status: newStatus, progress: updatedProgress };
      }
      return order;
    }));
    alert(`Order ${orderId} status updated to ${newStatus}`);
  };

  const filteredOrders = orders.filter(order => filterStatus === 'All Orders' || order.status === filterStatus);

  const getNextStatus = (current) => {
    const flow = { 'Placed': 'Confirmed', 'Confirmed': 'Packed', 'Packed': 'Shipped', 'Shipped': 'Delivered' };
    return flow[current];
  };

  return (
    <div className="px-4 sm:px-6 lg:px-12 py-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Order Management ({filteredOrders.length})
        </h1>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="bg-white border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          {statusOptions.map(status => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
      </div>

      {/* Orders List */}
      <div className="space-y-6">
        {filteredOrders.map((order) => (
          <div key={order.id} className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
            {/* Order Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">{order.id}</h2>
                <p className="text-gray-600 mb-2">Ordered on {order.orderDate}</p>
                <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-6 text-sm text-gray-500">
                  <div className="flex items-center space-x-1 mb-1 sm:mb-0">
                    <Phone className="w-4 h-4" />
                    <span>{order.customerPhone}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <User className="w-4 h-4" />
                    <span>{order.customerName}</span>
                  </div>
                </div>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-2xl font-bold text-gray-900 mb-2">Rs. {order.totalAmount}</p>
                {getStatusBadge(order.status)}
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              {/* Items */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Items Ordered</h3>
                <div className="space-y-4">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{item.emoji}</span>
                        <div>
                          <h4 className="font-medium text-gray-900">{item.name}</h4>
                          <p className="text-sm text-gray-500">Qty: {item.quantity} × Rs. {item.price}</p>
                        </div>
                      </div>
                      <p className="font-bold text-gray-900">Rs. {item.total}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Progress */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Progress</h3>
                <div className="space-y-3">
                  {order.progress.map((step, i) => (
                    <div key={i} className="flex items-center space-x-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                        step.completed ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-400'
                      }`}>
                        {step.completed
                          ? <Check className="w-4 h-4" />
                          : <div className="w-2 h-2 bg-gray-400 rounded-full" />}
                      </div>
                      <div className="flex-1">
                        <p className={`font-medium ${step.completed ? 'text-green-600' : 'text-gray-400'}`}>{step.step}</p>
                        {step.timestamp && <p className="text-xs text-gray-500">{step.timestamp}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 mt-6 pt-6 border-t border-gray-200">
              {order.status === 'Confirmed' && (
                <button
                  onClick={() => handleMarkAsPacked(order.id)}
                  className="w-full sm:w-auto flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium"
                >
                  <Check className="w-4 h-4" />
                  <span>Mark as Packed</span>
                </button>
              )}

              {getNextStatus(order.status) && order.status !== 'Delivered' && (
                <button
                  onClick={() => handleUpdateOrderStatus(order.id, getNextStatus(order.status))}
                  className="w-full sm:w-auto flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium"
                >
                  <Check className="w-4 h-4" />
                  <span>Mark as {getNextStatus(order.status)}</span>
                </button>
              )}

              <button
                onClick={() => handleContactCustomer(order.customerName, order.customerPhone)}
                className="w-full sm:w-auto flex items-center space-x-2 bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-100"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Contact Customer</span>
              </button>

              <button
                onClick={() => handleGenerateInvoice(order)}
                className="w-full sm:w-auto flex items-center space-x-2 bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-100"
              >
                <FileText className="w-4 h-4" />
                <span>Generate Invoice</span>
              </button>
            </div>
          </div>
        ))}

        {filteredOrders.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No orders found for the selected filter.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersPage;

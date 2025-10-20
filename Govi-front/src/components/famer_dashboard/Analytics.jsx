import React, { useState } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, BarChart, Bar
} from 'recharts';
import { Download } from 'lucide-react';

const Analytics = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('6 months');

  const revenueData = [
    { month: 'Jan', revenue: 12000, orders: 45, avgOrder: 267 },
    { month: 'Feb', revenue: 15000, orders: 52, avgOrder: 288 },
    { month: 'Mar', revenue: 18000, orders: 63, avgOrder: 286 },
    { month: 'Apr', revenue: 22000, orders: 71, avgOrder: 310 },
    { month: 'May', revenue: 20000, orders: 68, avgOrder: 294 },
    { month: 'Jun', revenue: 25000, orders: 82, avgOrder: 305 }
  ];

  const productData = [
    { name: 'Fresh Tomatoes', sales: 14000 },
    { name: 'Cucumbers', sales: 4080 },
    { name: 'Bell Peppers', sales: 4140 },
    { name: 'Carrots', sales: 2400 }
  ];

  const monthlySummary = [
    { month: 'Jan', revenue: 12000, orders: 45, avgOrder: 267, growth: '+12%' },
    { month: 'Feb', revenue: 15000, orders: 52, avgOrder: 288, growth: '+25%' },
    { month: 'Mar', revenue: 18000, orders: 63, avgOrder: 286, growth: '+20%' },
    { month: 'Apr', revenue: 22000, orders: 71, avgOrder: 310, growth: '+22%' },
    { month: 'May', revenue: 20000, orders: 68, avgOrder: 294, growth: '-9%' },
    { month: 'Jun', revenue: 25000, orders: 82, avgOrder: 305, growth: '+25%' }
  ];

  const periods = ['1 month', '3 months', '6 months', '1 year'];

  const handleExportData = (type) => {
    const data = type === 'revenue'
      ? "Month,Revenue,Orders,Avg Order Value\n" +
        revenueData.map(row => `${row.month},${row.revenue},${row.orders},${row.avgOrder}`).join('\n')
      : type === 'products'
      ? "Product,Sales\n" +
        productData.map(row => `${row.name},${row.sales}`).join('\n')
      : "Month,Revenue,Orders,Avg Order Value,Growth\n" +
        monthlySummary.map(row => `${row.month},${row.revenue},${row.orders},${row.avgOrder},${row.growth}`).join('\n');

    const blob = new Blob([data], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${type}_${selectedPeriod.replace(' ', '_')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    alert(`${type.charAt(0).toUpperCase() + type.slice(1)} data exported successfully!`);
  };

  const handleGenerateReport = () => {
    const totalRevenue = revenueData.reduce((sum, r) => sum + r.revenue, 0);
    const totalOrders = revenueData.reduce((sum, r) => sum + r.orders, 0);
    const avgOrderValue = Math.round(
      revenueData.reduce((sum, r) => sum + r.avgOrder, 0) / revenueData.length
    );

    alert(
      `Comprehensive report for ${selectedPeriod}:\n\nTotal Revenue: Rs. ${totalRevenue.toLocaleString()}\nTotal Orders: ${totalOrders}\nAvg Order Value: Rs. ${avgOrderValue}`
    );
  };

  return (
    <div className="px-4 sm:px-6 lg:px-12 py-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Analytics & Reports</h1>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="w-full sm:w-auto bg-white border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            {periods.map(period => (
              <option key={period} value={period}>{period}</option>
            ))}
          </select>
          <button
            onClick={handleGenerateReport}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium"
          >
            <Download className="w-4 h-4" />
            Generate Report
          </button>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Revenue Line Chart */}
        <div className="bg-white p-5 rounded-xl border shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-semibold text-gray-900">Revenue Trends</h2>
            <button onClick={() => handleExportData('revenue')} className="text-gray-400 hover:text-gray-700">
              <Download className="w-5 h-5" />
            </button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis tickFormatter={(v) => `Rs. ${v / 1000}K`} />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Product Bar Chart */}
        <div className="bg-white p-5 rounded-xl border shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-semibold text-gray-900">Product Performance</h2>
            <button onClick={() => handleExportData('products')} className="text-gray-400 hover:text-gray-700">
              <Download className="w-5 h-5" />
            </button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={productData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis tickFormatter={(v) => `Rs. ${v / 1000}K`} />
              <Tooltip />
              <Bar dataKey="sales" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly Summary Table (NO LINES) */}
      <div className="bg-white p-5 rounded-xl border shadow-sm">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-lg font-semibold text-gray-900">Monthly Summary</h2>
          <button
            onClick={() => handleExportData('summary')}
            className="text-sm text-gray-700 px-4 py-2 border border-gray-300 rounded hover:bg-gray-100"
          >
            <Download className="w-4 h-4 inline mr-1" />
            Export Table
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-sm">
            <thead>
              <tr className="text-gray-600">
                <th className="py-2 px-4 text-left">Month</th>
                <th className="py-2 px-4 text-left">Revenue</th>
                <th className="py-2 px-4 text-left">Orders</th>
                <th className="py-2 px-4 text-left">Avg. Order</th>
                <th className="py-2 px-4 text-left">Growth</th>
              </tr>
            </thead>
            <tbody>
              {monthlySummary.map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-4 font-medium text-gray-900">{row.month}</td>
                  <td className="py-3 px-4">Rs. {row.revenue.toLocaleString()}</td>
                  <td className="py-3 px-4">{row.orders}</td>
                  <td className="py-3 px-4">Rs. {row.avgOrder}</td>
                  <td className="py-3 px-4">
                    <span className={`font-medium ${row.growth.includes('+') ? 'text-green-600' : 'text-red-600'}`}>
                      {row.growth}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Analytics;

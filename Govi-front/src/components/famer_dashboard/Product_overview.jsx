import React from "react";
import {
  DollarSign,
  Package,
  Eye,
  BarChart3,
  Plus,
  MessageCircle,
} from "lucide-react";

export default function Product_overview({ setActiveTab }) {
  const metricsCards = [
    {
      title: "Total Revenue",
      value: "Rs. 22,220",
      change: "+12% from last month",
      changeType: "positive",
      icon: DollarSign,
      iconColor: "text-green-500",
      iconBg: "bg-white",
    },
    {
      title: "Total Orders",
      value: "113",
      change: "+8% from last month",
      changeType: "positive",
      icon: Package,
      iconColor: "text-blue-500",
      iconBg: "bg-white",
    },
    {
      title: "Active Products",
      value: "2",
      change: "Out of 3 total",
      changeType: "neutral",
      icon: Package,
      iconColor: "text-orange-500",
      iconBg: "bg-white",
    },
    {
      title: "Profile Views",
      value: "2,697",
      change: "+15% from last month",
      changeType: "positive",
      icon: Eye,
      iconColor: "text-purple-500",
      iconBg: "bg-white",
    },
  ];

  const recentActivities = [
    { icon: "🍅", title: "New order received for Fresh Tomatoes", time: "2 hours ago" },
    { icon: "👁️", title: "Your product page was viewed 15 times", time: "4 hours ago" },
    { icon: "⚠️", title: "Green Bell Peppers are out of stock", time: "6 hours ago" },
    { icon: "💰", title: "Payment received for Order #ORD-001", time: "1 day ago" },
  ];

  const quickActions = [
    {
      title: "Add New Product",
      icon: Plus,
      bgColor: "bg-green-600 hover:bg-green-700",
      textColor: "text-white",
      targetTab: "Create Ad",
    },
    {
      title: "View Recent Orders",
      icon: Eye,
      bgColor: "bg-white hover:bg-gray-50 border border-gray-200",
      textColor: "text-gray-700",
      targetTab: "Orders",
    },
    {
      title: "View Analytics",
      icon: BarChart3,
      bgColor: "bg-white hover:bg-gray-50 border border-gray-200",
      textColor: "text-gray-700",
      targetTab: "Analytics",
    },
    {
      title: "Contact Support",
      icon: MessageCircle,
      bgColor: "bg-white hover:bg-gray-50 border border-gray-200",
      textColor: "text-gray-700",
      targetTab: "Profile",
    },
  ];

  const topProducts = [
    { rank: 1, name: "Fresh Organic Tomatoes", orders: "56 orders", revenue: "Rs. 14,000", rankBg: "bg-green-600" },
    { rank: 2, name: "Fresh Cucumbers", orders: "34 orders", revenue: "Rs. 4,080", rankBg: "bg-green-600" },
    { rank: 3, name: "Green Bell Peppers", orders: "23 orders", revenue: "Rs. 4,140", rankBg: "bg-green-600" },
  ];

  return (
    <div className="w-full px-6 xl:px-20">
      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metricsCards.map((card, index) => (
          <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-2">{card.title}</h3>
                <p className="text-3xl font-bold text-gray-900 mb-2">{card.value}</p>
                <p className={`text-sm font-medium ${
                  card.changeType === "positive"
                    ? "text-green-600"
                    : card.changeType === "negative"
                    ? "text-red-600"
                    : "text-gray-500"
                }`}>{card.change}</p>
              </div>
              <div className={`p-3 rounded-xl ${card.iconBg} shadow-sm`}>
                <card.icon className={`w-6 h-6 ${card.iconColor}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Recent Activity */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Activity</h2>
          <div className="space-y-6">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="text-2xl flex-shrink-0 mt-1">{activity.icon}</div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900 mb-1">{activity.title}</p>
                  <p className="text-sm text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
          <div className="space-y-4">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={() => {
                  if (action.targetTab && setActiveTab) {
                    setActiveTab(action.targetTab);
                  }
                }}
                className={`w-full flex items-center space-x-4 p-4 rounded-xl transition-all duration-200 font-medium ${action.bgColor} ${action.textColor}`}
              >
                <action.icon className="w-5 h-5" />
                <span>{action.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Top Performing Products */}
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Top Performing Products</h2>
        <div className="space-y-4">
          {topProducts.map((product, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors"
            >
              <div className="flex items-center space-x-4">
                <div className={`w-10 h-10 ${product.rankBg} text-white rounded-full flex items-center justify-center font-bold text-lg`}>
                  {product.rank}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg">{product.name}</h3>
                  <p className="text-gray-500">{product.orders}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-900 text-lg">{product.revenue}</p>
                <p className="text-sm text-gray-500">Revenue</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

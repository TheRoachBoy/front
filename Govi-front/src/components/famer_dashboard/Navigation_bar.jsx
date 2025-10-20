import React, { useState, useEffect } from "react";
import Product_overview from "./Product_overview";
import MyProducts from "./MyProducts";
import CreateAd from "./CreateAd";
import Orders from "./Orders";
import Analytics from "./Analytics";
import Profile from "./Profile";

const tabs = ["Overview", "My Products", "Create Ad", "Orders", "Analytics", "Profile"];

export default function Navigation_bar() {
  const [activeTab, setActiveTab] = useState("Overview");

  const renderTabContent = () => {
    switch (activeTab) {
      case "Overview":
        return <Product_overview setActiveTab={setActiveTab} />;
      case "My Products":
        return <MyProducts />;
      case "Create Ad":
        return <CreateAd />;
      case "Orders":
        return <Orders />;
      case "Analytics":
        return <Analytics />;
      case "Profile":
        return <Profile />;
      default:
        return null;
    }
  };

  return (
    <div className="py-6 bg-gray-50 min-h-screen overflow-x-hidden overflow-y-auto">
      {/* Header */}
      <div className="w-full px-4 sm:px-6 xl:px-20 mb-4 sm:mb-6">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">
          Farmer Dashboard
        </h1>
        <p className="text-gray-600 text-sm sm:text-base">
          Manage your products, orders, and grow your agricultural business
        </p>
      </div>

      {/* Tabs */}
      <div className="w-full px-4 sm:px-6 xl:px-20 mb-6">
        <div className="flex sm:grid sm:grid-cols-6 gap-2 sm:gap-0 overflow-x-auto bg-gray-200 rounded-full shadow-sm w-full no-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 whitespace-nowrap px-3 py-2 text-sm font-medium transition-all ${
                activeTab === tab
                  ? "bg-white text-black shadow-inner"
                  : "text-black"
              } rounded-full text-center`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="w-full px-4 sm:px-6 xl:px-20">{renderTabContent()}</div>
    </div>
  );
}

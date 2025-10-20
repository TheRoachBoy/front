const Topperformance = () => {
  const categories = [
    { name: "Vegetables", orders: 145, revenue: 45600 },
    { name: "Fruits", orders: 89, revenue: 28900 },
  ];

  const sortedcatego = [...categories].sort((a, b) => b.revenue - a.revenue);
  return (
    <>
      <div className="w-1/2  border-2 border-gray-400 rounded-2xl">
        <div className="font-semibold p-6">Top Performing Categories</div>
        {sortedcatego.map((cat, index) => (
          <div className="p-2 ">
            <div className="bg-gray-200 px-3 py-4 rounded-xl flex items-center justify-between">
              <div className="flex">
                <div className="w-8 h-8 rounded-full p-2 bg-green-600 flex items-center justify-center text-white mr-2">
                  {index + 1}
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold text-sm">{cat.name}</span>
                  <span className="text-xs text-gray-600">
                    {cat.orders} orders
                  </span>
                </div>
              </div>
              <div className="flex flex-col">
                <div className="font-semibold">Rs. {cat.revenue}</div>
                <div className="text-xs  text-gray-600">Revenue</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
export default Topperformance;

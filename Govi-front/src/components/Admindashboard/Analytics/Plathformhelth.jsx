const Plathformhealth = () => {
  const platformHealth = [
    { title: "Server Performance", value: 95 },
    { title: "Database Health", value: 88 },
    { title: "Payment Success Rate", value: 97 },
    { title: "User Satisfaction", value: 92 },
  ];
  return (
    <>
      <div className="bg-white p-6 rounded-2xl border-2 border-gray-400 w-1/2 ">
        <h2 className="font-semibold mb-4">Platform Health</h2>
        <div className="space-y-4">
          {platformHealth.map((item, index) => (
            <div key={index}>
              <div className="flex justify-between mb-1">
                <span className="text-gray-700 text-sm font-semibold">
                  {item.title}
                </span>
                <span className="text-gray-500 text-sm">{item.value}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-black h-2 rounded-full"
                  style={{ width: `${item.value}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Plathformhealth;

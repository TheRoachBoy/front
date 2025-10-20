const Statuscard = ({ icon, count, type, iconcolor }) => {
  return (
    <>
      <div className="border-2 w-1/3 h-30 rounded-xl flex flex-col justify-center items-center gap-2 p-3  border-gray-400">
        <span className={`text-4xl ${iconcolor}`}>{icon}</span>
        <p className="text-2xl font-bold">{count}</p>
        <p className="text-gray-500 text-sm">{type}</p>
      </div>
    </>
  );
};
export default Statuscard;

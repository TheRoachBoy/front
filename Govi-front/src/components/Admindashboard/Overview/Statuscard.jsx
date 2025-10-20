const Statuscard = ({ top, middle, bottom, icon, iconcolor, bottomtext }) => {
  return (
    <>
      <div className=" flex justify-between w-full lg:w-1/4 h-25 border-2 border-gray-400 rounded-2xl p-2">
        <div className="flex flex-col gap-1  justify-center">
          <p className="text-xs">{top}</p>
          <p className="font-bold">{middle}</p>
          <p className={`text-xs ${bottomtext} `}>{bottom}</p>
        </div>
        <div className={`text-2xl flex items-center ${iconcolor} `}>{icon}</div>
      </div>
    </>
  );
};
export default Statuscard;

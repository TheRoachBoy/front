const Statuscard = ({ symbol, color, title, count }) => {
  return (
    <>
      <div className="w-1/4 border-2 border-gray-400 rounded-2xl h-40 flex flex-col items-center justify-center gap-2">
        <span className={`${color} text-5xl`}>{symbol}</span>
        <span className="text-xl font-semibold">
          {title == "Average Order Value" ? "Rs. " : ""}
          {count}
        </span>
        <span className="text-gray-500 text-sm">{title}</span>
      </div>
    </>
  );
};

export default Statuscard;

const Button = ({ name, bgcolor, textcolor, icon }) => {
  return (
    <button
      className={`${bgcolor} ${textcolor} flex items-center gap-2 py-1 px-2 text-sm rounded-lg m-2 border-2 border-gray-300 w-24 cursor-pointer hover:shadow-xl shadow-gray-600`}
    >
      {icon} {name}
    </button>
  );
};
export default Button;

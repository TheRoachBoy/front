import { FaBeer } from "react-icons/fa";
import { FiHome } from "react-icons/fi";
import { AiFillProduct } from "react-icons/ai";
import { AiOutlineMessage } from "react-icons/ai";
import { AiOutlineInfoCircle } from "react-icons/ai";

const Button = ({ text, size, iconname, fun }) => {
  const sizeclass = {
    xl: "p-2 hover:text-green-600 border-2-white focus:bg-green-600 focus:text-white focus:transition duration-300  rounded-lg w-30 flex justify-center items-center gap-2 cursor-pointer",
    s: "p-2 hover:text-green-600 border-2-white focus:bg-green-600 focus:text-white focus:transition duration-300  w-64 flex p-2 items-center gap-4 cursor-pointer",
  };
  const icons = {
    home: <FiHome />,
    products: <AiFillProduct />,
    messages: <AiOutlineMessage />,
    about: <AiOutlineInfoCircle />,
  };

  return (
    <div>
      <button className={`${sizeclass[size]}`} onClick={()=> fun(iconname)}>
        {iconname && icons[iconname]}
        {text}
      </button>
    </div>
  );
};
export default Button;

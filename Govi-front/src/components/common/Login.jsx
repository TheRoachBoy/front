import React from "react";
import { FaBeer } from "react-icons/fa";
import { FaUser } from "react-icons/fa";

const Login = ({ size }) => {
  return (
    <>
      <div className=" w-20 rounded-lg flex justify-center items-center gap-2 p-1 bg-gray-150 text-sm">
        <span className={`text-${size}`}>
          <FaUser />
        </span>
        <span>Login</span>
      </div>
    </>
  );
};
export default Login;

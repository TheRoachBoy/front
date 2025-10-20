import React from "react";
import { LuFacebook, LuTwitter } from "react-icons/lu";
import { FaInstagram } from "react-icons/fa";
const Footer = () => {
  return (
    <>
      <div>

        <div className="bg-slate-900 w-full flex flex-col md:flex-row flex-wrap h-auto md:h-40 justify-center items-center text-center px-4 md:px-10 py-6 md:py-0">

          {/* Left Section */}
          <div className="w-full md:w-1/3 text-gray-400 p-3 flex flex-col items-center">
            <h6 className="pt-3 max-w-xs">
              Connecting farmers with customers for fresher, better produce.
            </h6>
            <ul className="flex gap-4 pt-3">
              <li>
                <LuFacebook className="text-xl cursor-pointer hover:text-green-400 transition duration-500" />
              </li>
              <li>
                <LuTwitter className="text-xl cursor-pointer  hover:text-green-400 transition duration-500" />
              </li>
              <li>
                <FaInstagram className="text-xl cursor-pointer  hover:text-green-400 transition duration-500" />
              </li>
            </ul>
          </div>


          {/* Middle Section */}
          <div className="w-full md:w-1/3 p-3 flex flex-col items-center">
            <h5 className="text-white">Quick Links</h5>
            <ul className="text-gray-400 cursor-pointer text-sm gap-2">
              <li className=" hover:text-white">About Us</li>
              <li className="hover:text-white">Products</li>
              <li className="hover:text-white">Become a Seller</li>
              <li className="hover:text-white">Contact Us</li>
            </ul>
          </div>


          {/* Right Section */}
          <div className="w-full md:w-1/3 p-3 flex flex-col items-center">
            <h5 className="text-white">Support</h5>
            <ul className="text-gray-400 cursor-pointer text-sm gap-2">
              <li className=" hover:text-white">Help Center</li>
              <li className="hover:text-white">Privacy Policy</li>
              <li className="hover:text-white">Terms of Service</li>
              <li className="hover:text-white">Refund Policy</li>
            </ul>
          </div>

        </div>
      </div>


      {/* Bottom Section */}
      <div className="bg-slate-900 w-full h-auto py-4 flex flex-col justify-center items-center px-4">
        <hr className="border-t border-white w-3/4 pb-2" />
        <p className="text-gray-400 text-sm text-center">
          © 2025 GoviMart. All rights reserved.
        </p>
      </div>
    </>
  );
};
export default Footer;

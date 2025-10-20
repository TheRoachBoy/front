import React, { useState } from "react";
import { FaBeer } from "react-icons/fa";
import { MdOutlineLanguage } from "react-icons/md";
const LanguageSwitcher = () => {
  const [setlanguage] = useState("EN");
  const languagechange = (event) => {
    setlanguage(event.target.value);
    console.log(event.target.value);
  };

  return (
    <>
      <div className=" w-35 border-2 rounded-lg flex justify-center items-center gap-2 p-1 bg-gray-150">
        <span>
          <MdOutlineLanguage />
        </span>
        <select
          onChange={languagechange}
          className="focus:outline-none w-30  text-sm cursor-pointer "
        >
          <option value="EN">English</option>
          <option value="SIN">සිංහල</option>
          <option value="TAM">தமிழ்</option>
        </select>
      </div>
    </>
  );
};
export default LanguageSwitcher;

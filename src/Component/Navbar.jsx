import React from "react";

const Navbar = ({ Text, setText }) => {
  return (
    <div className="max-w-[1400px] px-4 w-full flex justify-between items-center">
      <div>
        <img src="https://techwave.framer.website/" alt="" />
        <h3 className="font-semibold text-2xl md:text-3xl">Tech Wave</h3>
      </div>

      <div className="flex  gap-5 items-center">
        <ul className="hidden md:flex gap-5 ">
          <li className="text-gray-400 m-auto hover:px-2 hover:bg-gray-400 hover:text-black rounded-md  text-xl flex items-center cursor-pointer transform duration-100">
            store
          </li>
          <li className="text-gray-400 m-auto hover:px-2 hover:bg-gray-400 hover:text-black rounded-md  text-xl flex items-center cursor-pointer transform duration-100">
            About
          </li>
          <li className="text-gray-400 m-auto hover:px-2 hover:bg-gray-400 hover:text-black rounded-md  text-xl flex items-center cursor-pointer transform duration-100">
            Support
          </li>
          <li className="text-gray-400 m-auto hover:px-2 hover:bg-gray-400 hover:text-black rounded-md  text-xl flex items-center cursor-pointer transform duration-100">
            Contact
          </li>
        </ul>
        <input
          type="search"
          className="border-2 border-gray-300 pl-3 h-9 md:px-3 rounded-full py-2"
          placeholder="Search"
          value={Text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
    </div>
  );
};

export default Navbar;

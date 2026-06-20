import React from "react";
import { FaWhatsapp } from "react-icons/fa";


const MiddleImage = () => {
  return (
    <div className="relative">
      <img className="h-120 w-full object-cover" src="medicines.png" alt="" />
      <div className="absolute top-0 left-0 h-full flex flex-col justify-center pl-16">
        <p className="text-gray-700 text-xl tracking-wide mb-2">
          WELCOME TO PHARMACY
        </p>

        <h1 className="text-7xl font-bold text-black leading-tight">
          Your Health
        </h1>

        <h1 className="text-7xl font-bold text-teal-500 mb-4">Our Priority</h1>

        <p className="text-gray-700 text-lg ">
          We provide genuine medicines, expert advice,
        </p>

        <p className="text-gray-700 text-lg mb-10">
          and best healthcare products.
        </p>

        <div>
          <input className="h-8 rounded-l-xl outline-none pl-2 border border-white bg-white" type="text" name="" id="" placeholder="Search Medicines" />
          <button className="text-white bg-green-800 h-8 rounded-r-xl px-3 ">Search</button>
        </div>
        <div className="mt-3 flex items-center gap-1 bg-green-700 w-[200px] py-1 px-2 rounded-xl text-white">
          <FaWhatsapp />
          <span>WhatsApp Call now</span>
        </div>
      </div>
    </div>
  );
};

export default MiddleImage;

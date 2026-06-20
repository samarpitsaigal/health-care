import React from "react";
import { IoIosCall } from "react-icons/io";
import { CiMail } from "react-icons/ci";
import { CiClock1 } from "react-icons/ci";
import { CiDeliveryTruck } from "react-icons/ci";


const Navbar = () => {
  return (
    <div className="flex items-center text-white h-12 bg-[#00897B] gap-10 pl-5">
      <div className="flex items-center gap-1">
        <IoIosCall size={23} />
        <span className="text-md">+91 9876543210</span>
      </div>
      <div className="flex items-center gap-2">
        <CiMail size={20} />
        <span>pharmacy@gmail.com</span>
      </div>

      <div className="flex items-center gap-1">
        <CiClock1 className="text-yellow-300 text-xl" />
        <span> 9 AM - 10 PM</span>
      </div>
      <div className="flex items-center gap-1">
        <CiDeliveryTruck className="text-xl text-yellow-300" />
        <span> Free Delivery Above ₹500</span>
      </div>
    </div>
  );
};

export default Navbar;

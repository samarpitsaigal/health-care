import React from "react";
import { BsPersonFill } from "react-icons/bs";
import { FaFileAlt } from "react-icons/fa";
import { ImLab } from "react-icons/im";
import { IoBagAdd } from "react-icons/io5";

const Services = () => {
  return (
    <div className="mt-10">
      <p className="text-xl font-bold text-gray-900 mb-2">Our Services</p>
      <div className="flex justify-between">
        <div className="btn1">
          <div className="icon1">
            <FaFileAlt size={28}/>
          </div>
          <p className="font-semibold">Prescription Upload</p>
          <p className="text-center">Upload prescription and <br /> we'll deliver medicines.</p>
        </div>

        <div className="btn1">
          <div className="icon1">
            <IoBagAdd size={28}/>
          </div>
          <p className="font-semibold">Health Product</p>
          <p>Wide range of healthcare <br /> wellness products.</p>
        </div>

        <div className="btn1">
          <div className="icon1">
            <BsPersonFill size={28}/>
          </div>
          <p className="font-semibold">Personal Care</p>
          <p>Top brands for your daily <br /> personal care needs.</p>
        </div>

        <div className="btn1">
          <div className="icon1">
            <ImLab size={28} />
          </div>
          <p className="font-semibold">Lab Tests</p>
          <p>Book lab tests and get <br /> reports online.</p>
        </div>
      </div>
    </div>
  );
};

export default Services;

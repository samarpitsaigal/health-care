import React from "react";
import { AiFillTwitterCircle } from "react-icons/ai";
import { FaFacebook, FaInstagramSquare } from "react-icons/fa";
import { HiLocationMarker } from "react-icons/hi";
import { IoCall } from "react-icons/io5";
import { TbBrandLinkedinFilled, TbMailFilled } from "react-icons/tb";

const Footer = () => {
  return (
    <>
      <div className="bg-teal-900 text-white px-10 py-8">
        <div className="grid grid-cols-1 gap-8">
          <div>
            <h2 className="text-xl font-bold mb-3">Pharmacy</h2>
            <div className="flex flex-col gap-3">
              <p className="text-gray-300">
                Your trusted online pharmacy <br />
                for genuine medicines and <br /> healthcare products.
              </p>
              <div className="flex gap-2">
                <FaFacebook size={25} />
                <FaInstagramSquare className="rounded-xl" size={25} />
                <AiFillTwitterCircle size={25} />
                <TbBrandLinkedinFilled size={25} />
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-3">Quick Links</h2>
            <ul className="space-y-2">
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="/">About Us</a>
              </li>
              <li>
                <a href="/">Products</a>
              </li>
              <li>
                <a href="/">Services</a>
              </li>
              <li>
                <a href="/">Prescription Upload</a>
              </li>
              <li>
                <a href="/">Contact Us</a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-3">Customer Service</h2>
            <div className="space-y-2">
              <p>My Orders</p>
              <p>Track Order</p>
              <p>Returns</p>
              <p>Privacy Policy</p>
              <p>Terms & Conditions</p>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-3">Contact Us</h2>
            <div className="space-y-2">
              <p className="flex gap-1.5 items-center">
                {" "}
                <IoCall size={20} /> +91 9876543210
              </p>
              <p className="flex gap-1.5 items-center">
                <TbMailFilled size={20} />
                pharmacy@gmail.com
              </p>
              <div className="flex items-start gap-2 ">
                <HiLocationMarker size={20} className="mt-1 flex-shrink-0" />

                <div>
                  <p>123, Health Street</p>
                  <p>Medical City, India</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-teal-700 flex justify-center items-center h-10">
        <p>@ 2025 Pharmacy. All Rights Reserved.</p>
      </div>
    </>
  );
};

export default Footer;

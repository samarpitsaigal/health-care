import React from "react";
import "../App";
import { FaPlus } from "react-icons/fa";

const BottomNavbar = () => {
  // const navLink ="hover:text-[#00897B] hover:border-b-2 hover:border-[#00897B]";

  return (
    <>
    <header className="flex justify-between items-center h-20   px-4">
      <div className="flex items-center gap-2">
        <div className="border rounded-full h-10 w-10 bg-[#00897B] flex items-center justify-center text-white ">
          <FaPlus size={23} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-[#00897B]">Pharmacy</h2>
          <p className="text-sm text-gray-500">Your Health, Our Priority</p>
        </div>
      </div>

      <nav class="nav-menu">
        <ul className="flex gap-10 font-medium">
          <li>
            <a href="index.html">Home</a>
          </li>
          <li>
            <a href="about.html">About Us</a>
          </li>
          <li>
            <a href="products.html">Products</a>
          </li>
          <li>
            <a href="services.html">Services</a>
          </li>
          <li>
            <a href="prescription.html">Prescription Upload</a>
          </li>
          <li>
            <a href="contact.html">Contact Us</a>
          </li>
        </ul>
      </nav>
    </header>
    </>
  );
};

// <div class="search-box">
//   <input type="text" placeholder="Search Medicines..." />
// </div>

// <div class="action-buttons">
//   <a href="https://wa.me/919876543210" class="whatsapp-btn">
//     WhatsApp
//   </a>
//   <a href="tel:+919876543210" class="call-btn">
//     Call Now
//   </a>
// </div>

// <div class="menu-toggle">☰</div>

export default BottomNavbar;

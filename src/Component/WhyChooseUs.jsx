import React from "react";
import { BsCheckCircle } from "react-icons/bs";

const WhyChooseUs = () => {
  return (
    <div className="flex flex-col mt-10 mb-5">
      <p className="text-xl font-bold text-gray-900 mb-2">Why Choose Us?</p>
      <div className="flex justify-between gap-3">
        <div className="btn3">
          <div className="icon2">
            <BsCheckCircle size={40} />
          </div>
          <div>
            <p className="font-bold">Best Quality</p>
            <p>We ensure the best quality products for your health.</p>
          </div>
        </div>

        <div className="btn3">
          <div className="icon2">
            <BsCheckCircle size={40} />
          </div>
          <div>
            <p className="font-bold">Affordable Prices</p>
            <p>Competitive prices on all medicines and products.</p>
          </div>
        </div>

        <div className="btn3">
          <div className="icon2">
            <BsCheckCircle size={40} />
          </div>
          <div>
            <p className="font-bold">Secure Payments</p>
            <p>100% secure and safe payment options.</p>
          </div>
        </div>
        <div className="btn3">
          <div className="icon2">
            <BsCheckCircle size={40} />
          </div>
          <div>
            <p className="font-bold">Easy Returns</p>
            <p>Hassle-free returns and refund policy</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;

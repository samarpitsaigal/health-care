import React from "react";
import { BiSupport } from "react-icons/bi";
import { CiDeliveryTruck } from "react-icons/ci";
import { GiMedicines } from "react-icons/gi";

const Support = () => {
  return (
    <div className="flex mt-10 justify-between ">
      <div className="btn">
        <div className="icons">
          <GiMedicines size={28} />
        </div>
        <div>
          <p className="font-bold">Geniune Medicines</p>
          <p>
            100% original and <br /> doctor-recommended medicines.
          </p>
        </div>
      </div>
      <div className="btn">
        <div className="icons">
          <GiMedicines size={28} />
        </div>
        <div>
          <p className="font-bold">Fast Delivery</p>
          <p>
            providing trusted medicines and healthcare <br /> essentials at prices that fit every budget.
          </p>
        </div>
      </div>

      <div className="btn">
        <div className="icons">
          <CiDeliveryTruck size={28} />
        </div>
        <div>
          <p className="font-bold">Fast Delivery</p>
          <p>Quick and safe delivery <br /> at your doorstep.</p>
        </div>
      </div>

      <div className="btn">
        <div className="icons">
          <BiSupport size={28} />
        </div>
        <div>
          <p className="font-bold">24/7 Support</p>
          <p>We are here to help you <br /> anytime, anywhere.</p>
        </div>
      </div>
    </div>
  );
};

export default Support;

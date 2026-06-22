import "./App.css";

import Navbar from "./Component/Navbar";
import BottomNavbar from "./Component/BottomNavbar";
import MiddleImage from "./Component/MiddleImage";
import Support from "./Component/Support";
import Services from "./Component/Services";
import WhyChooseUs from "./Component/WhyChooseUs";
import Footer from "./Component/Footer";

function App() {
  return (
    <>
      <div>
        <Navbar />
        <BottomNavbar />
        <MiddleImage />
        <div className="w-[90%] mx-auto">
          <Support />
          <Services />
          <WhyChooseUs/>
        </div>
        <Footer />
      </div>
    </>
  );
}

export default App;

import { Link } from "react-router-dom";

import logoImg from "../assets/logo.svg";
import { useEffect, useState } from "react";

// const Navbar = () => {
//   return (
//     <nav className="bg-white shadow-sm fixed w-full z-50">
//       <div className="px-4 py-2 flex justify-between items-center">
//         <div className="flex items-center space-x-4 ml-2">
//           <img src={logoImg} alt="Company Logo" className="h-16 w-16" />
//           <span className="text-gray-700 font-bold text-2xl">FoodXplorer</span>
//         </div>

//         <div className="absolute left-0 right-0 flex justify-center">
//           <div className="flex space-x-8">
//             <Link
//               to="/"
//               className="text-xl font-semibold text-gray-600 hover:text-gray-900"
//             >
//               Home
//             </Link>
//             <Link
//               to="/"
//               className="text-xl font-semibold text-gray-600 hover:text-gray-900"
//             >
//               About Us
//             </Link>
//             <Link
//               to="/"
//               className="text-xl font-semibold text-gray-600 hover:text-gray-900"
//             >
//               Contact Us
//             </Link>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

const Navbar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // get approx hero section height
      const heroHeight = window.innerHeight;

      // current scroll position
      const currentScrollY = window.scrollY;

      // determine if we're in the hero section or below it
      if (currentScrollY > heroHeight && lastScrollY < currentScrollY) {
        setIsVisible(false); // hide when scrolling down past hero
      } else if (currentScrollY < heroHeight || lastScrollY > currentScrollY) {
        setIsVisible(true); // show when in hero section or scrolling up
      }

      // update the last scroll position
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY]);

  return (
    <nav
      className={`bg-white shadow-sm fixed w-full z-50 transition-transform duration-300 ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="px-4 py-2 flex justify-between items-center">
        <div className="flex items-center space-x-4 ml-2">
          <img src={logoImg} alt="Company Logo" className="h-16 w-16" />
          <span className="text-gray-700 font-bold text-2xl">FoodXplorer</span>
        </div>

        <div className="absolute left-0 right-0 flex justify-center">
          <div className="flex space-x-8">
            <Link
              to="/"
              className="text-xl font-semibold text-gray-600 hover:text-gray-900"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="text-xl font-semibold text-gray-600 hover:text-gray-900"
            >
              About
            </Link>
            <Link
              to="/mealplanner"
              className="text-xl font-semibold text-gray-600 hover:text-gray-900"
            >
              Meal Planner
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

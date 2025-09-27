//* v1 without gradient ***********************************************
// import Search from "../components/Search";
// import {
//   Apple,
//   Pizza,
//   IceCream,
//   Popcorn,
//   Sandwich,
//   CupSoda,
//   Lollipop,
// } from "lucide-react";

// const foodIcons = [
//   Apple,
//   Pizza,
//   IceCream,
//   Popcorn,
//   Sandwich,
//   CupSoda,
//   Lollipop,
// ];

// const Home = () => {
//   const renderBackgroundIcons = () => {
//     return Array.from({ length: 25 }).map((_, rowIndex) => (
//       <div
//         key={`row-${rowIndex}`}
//         className="flex gap-16 justify-evenly w-full"
//         style={{
//           transform: `translateX(${rowIndex % 2 ? "4rem" : "0"})`,
//         }}
//       >
//         {[...foodIcons, ...foodIcons].map((Icon, iconIndex) => (
//           <Icon
//             key={`${rowIndex}-${iconIndex}`}
//             size={24}
//             className="text-gray-400 opacity-30"
//             strokeWidth={1}
//           />
//         ))}
//       </div>
//     ));
//   };

//   return (
//     <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
//       {/* Background Pattern */}
//       <div className="absolute inset-0 -z-10">
//         <div className="absolute inset-[-10%] flex flex-col gap-16">
//           {renderBackgroundIcons()}
//         </div>
//       </div>

//       {/* Content Container with Background */}
//       <div className="backdrop-blur-sm py-12 px-8 rounded-2xl w-full max-w-3xl">
//         {/* Hero Content */}
//         <article className="space-y-4">
//           <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
//             Delicious, Simple & Quick Recipes
//           </h1>
//           <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto">
//             Discover thousands of mouth-watering recipes tailored to your taste.
//             Search, explore, and cook with ease.
//           </p>
//         </article>

//         {/* Search Bar */}
//         <div className="mt-6 w-full max-w-xl mx-auto">
//           <Search />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Home;
//************************************************

//* v2 with gradient ***********************************************
// import { motion } from "framer-motion";
// import {
//   Apple,
//   Pizza,
//   IceCream,
//   Popcorn,
//   Sandwich,
//   CupSoda,
//   Lollipop,
//   ChevronsDown,
//   Salad,
//   Utensils,
//   ChefHat,
// } from "lucide-react";

// import DragDropSection from "../components/DragDropSection";

// const foodIcons = [
//   Apple,
//   Pizza,
//   IceCream,
//   Popcorn,
//   Sandwich,
//   CupSoda,
//   Lollipop,
// ];

// const ProcessSteps = () => {
//   const steps = [
//     {
//       icon: Salad,
//       text: "Select your fresh ingredients",
//       delay: 0.4,
//       // bgColor: "from-green-100 to-green-200",
//       // iconColor: "text-green-500",
//     },
//     {
//       icon: Utensils,
//       text: "Mix ingredients together",
//       delay: 0.6,
//       // bgColor: "from-yellow-100 to-yellow-200",
//       // iconColor: "text-yellow-500",
//     },
//     {
//       icon: ChefHat,
//       text: "Get your perfect recipe",
//       delay: 0.8,
//       // bgColor: "from-red-100 to-red-200",
//       // iconColor: "text-red-500",
//     },
//   ];

//   return (
//     <div className="relative flex justify-center gap-16 py-10">
//       {/* Curved Line Background */}
//       <svg
//         className="absolute top-8 left-0 w-full h-40 -z-10"
//         viewBox="0 0 800 200"
//         preserveAspectRatio="none"
//       >
//         <path
//           d="M 100 100 Q 400 0 700 100"
//           stroke="#FECACA"
//           strokeWidth="4"
//           fill="transparent"
//           strokeDasharray="12"
//           strokeLinecap="round"
//         />
//       </svg>

//       {steps.map((step, index) => (
//         <motion.div
//           key={index}
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, ease: "easeOut", delay: step.delay }}
//           className="flex flex-col items-center gap-4"
//         >
//           {/* Step Card */}
//           <motion.div
//             className={`p-6 bg-red-100 rounded-2xl shadow-lg relative`}
//             whileHover={{
//               scale: 1.1,
//               rotate: [0, 5, -5, 0],
//               backgroundColor: "rgb(254 226 226)",
//             }}
//             transition={{ type: "spring", stiffness: 300, damping: 20 }}
//           >
//             <motion.div
//             // animate={{ y: [0, -8, 0] }}
//             // transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
//             >
//               <step.icon size={40} className="text-red-400" />
//             </motion.div>
//           </motion.div>

//           {/* Step Text */}
//           <motion.p
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ duration: 0.5, delay: step.delay + 0.2 }}
//             className="text-lg font-semibold text-gray-700 text-center max-w-[160px]"
//           >
//             {step.text}
//           </motion.p>
//         </motion.div>
//       ))}
//     </div>
//   );
// };

// const Home = () => {
//   const renderBackgroundIcons = () => {
//     return Array.from({ length: 25 }).map((_, rowIndex) => (
//       <div
//         key={`row-${rowIndex}`}
//         className="flex gap-16 justify-evenly w-full"
//         style={{
//           transform: `translateX(${rowIndex % 2 ? "4rem" : "0"})`,
//         }}
//       >
//         {[...foodIcons, ...foodIcons].map((Icon, iconIndex) => (
//           //* v1
//           // <Icon
//           //   key={`${rowIndex}-${iconIndex}`}
//           //   size={24}
//           //   className="text-gray-400 opacity-50"
//           //   strokeWidth={1}
//           // />
//           //* v2
//           <>
//             <motion.div
//               animate={{ y: [0, -10, 0] }}
//               transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
//             >
//               <Icon
//                 size={24}
//                 className="text-gray-400 opacity-50"
//                 strokeWidth={1}
//               />
//             </motion.div>
//           </>
//         ))}
//       </div>
//     ));
//   };

//   return (
//     <section className="relative min-h-screen flex flex-col items-center justify-center text-center pt-20 px-4 overflow-hidden">
//       {/* Blurry Gradient Background */}
//       <article className="absolute inset-0 overflow-hidden -z-20">
//         <div className="absolute w-96 h-96 bg-yellow-200 opacity-30 blur-[120px] rounded-full top-10 left-10"></div>
//         <div className="absolute w-80 h-80 bg-yellow-200 opacity-30 blur-[120px] rounded-full bottom-10 right-10"></div>
//       </article>

//       {/* Icon Pattern Background */}
//       <article className="absolute inset-0 -z-10">
//         <div className="absolute inset-[-10%] flex flex-col gap-16">
//           {renderBackgroundIcons()}
//         </div>
//       </article>

//       <article className="backdrop-blur-sm py-6 px-8 rounded-2xl w-full max-w-3xl relative">
//         {/* Hero Content */}
//         <div className="space-y-4">
//           {/* <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
//             Delicious, Simple & Quick{" "}
//             <span className="bg-gradient-to-r from-red-400 to-orange-400 text-transparent bg-clip-text">
//               Recipes
//             </span>
//           </h1> */}
//           <motion.h1
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, ease: "easeOut" }}
//             className="text-4xl md:text-5xl font-bold text-gray-900"
//           >
//             Delicious, Simple & Quick{" "}
//             <span className="text-red-400">Recipes</span>
//           </motion.h1>

//           <motion.p
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
//             className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto"
//           >
//             Discover thousands of mouth-watering recipes tailored to your taste.
//             Search, explore, and cook with ease.
//           </motion.p>

//           <ProcessSteps />
//         </div>

//         <div className="flex justify-center pt-10">
//           {/* <button className="p-3 rounded-full bg-red-400 transition-all duration-300 hover:animate-bounce">
//             <ChevronsDown size={24} className="text-white" />
//           </button> */}
//           <motion.button
//             animate={{ y: [0, 10, 0] }}
//             transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
//             className="p-3 rounded-full bg-red-400 transition-all duration-300"
//           >
//             <ChevronsDown size={24} className="text-white" />
//           </motion.button>
//         </div>
//       </article>

//       <article className="w-full pt-10">
//         <DragDropSection />
//       </article>
//     </section>
//   );
// };

// export default Home;
//************************************************

//* v3 ***********************************************
import { useRef } from "react";
import { motion } from "framer-motion";
import {
  Apple,
  Pizza,
  IceCream,
  Popcorn,
  Sandwich,
  CupSoda,
  Lollipop,
  ChevronsDown,
  Salad,
  Utensils,
  ChefHat,
} from "lucide-react";

import DragDropSection from "../components/DragDropSection";

const foodIcons = [
  Apple,
  Pizza,
  IceCream,
  Popcorn,
  Sandwich,
  CupSoda,
  Lollipop,
];

const ProcessSteps = () => {
  const steps = [
    {
      icon: Salad,
      text: "Select your fresh ingredients",
      delay: 0.4,
      // bgColor: "from-green-100 to-green-200",
      // iconColor: "text-green-500",
    },
    {
      icon: Utensils,
      text: "Mix ingredients together",
      delay: 0.6,
      // bgColor: "from-yellow-100 to-yellow-200",
      // iconColor: "text-yellow-500",
    },
    {
      icon: ChefHat,
      text: "Get your perfect recipe",
      delay: 0.8,
      // bgColor: "from-red-100 to-red-200",
      // iconColor: "text-red-500",
    },
  ];

  return (
    <div className="relative flex justify-center gap-16 py-10">
      {/* Curved Line Background */}
      <svg
        className="absolute top-8 left-0 w-full h-40 -z-10"
        viewBox="0 0 800 200"
        preserveAspectRatio="none"
      >
        <path
          d="M 100 100 Q 400 0 700 100"
          stroke="#FECACA"
          strokeWidth="4"
          fill="transparent"
          strokeDasharray="12"
          strokeLinecap="round"
        />
      </svg>

      {steps.map((step, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: step.delay }}
          className="flex flex-col items-center gap-4"
        >
          {/* Step Card */}
          <motion.div
            className={`p-6 bg-red-100 rounded-2xl shadow-lg relative`}
            whileHover={{
              scale: 1.1,
              rotate: [0, 5, -5, 0],
              backgroundColor: "rgb(254 226 226)",
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <motion.div
            // animate={{ y: [0, -8, 0] }}
            // transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
              <step.icon size={40} className="text-red-400" />
            </motion.div>
          </motion.div>

          {/* Step Text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: step.delay + 0.2 }}
            className="text-lg font-semibold text-gray-700 text-center max-w-[160px]"
          >
            {step.text}
          </motion.p>
        </motion.div>
      ))}
    </div>
  );
};

const Home = () => {
  const dragDropRef = useRef(null);

  const handleScrollClick = () => {
    dragDropRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const renderBackgroundIcons = () => {
    return Array.from({ length: 25 }).map((_, rowIndex) => (
      <div
        key={`row-${rowIndex}`}
        className="flex gap-16 justify-evenly w-full"
        style={{
          transform: `translateX(${rowIndex % 2 ? "4rem" : "0"})`,
        }}
      >
        {[...foodIcons, ...foodIcons].map((Icon, iconIndex) => (
          <motion.div
            key={`${rowIndex}-${iconIndex}`}
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          >
            <Icon
              size={24}
              className="text-gray-400 opacity-50"
              strokeWidth={1}
            />
          </motion.div>
        ))}
      </div>
    ));
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Blurry Gradient Background */}
      <div className="fixed inset-0 overflow-hidden -z-20">
        <div className="absolute w-96 h-96 bg-yellow-200 opacity-30 blur-[120px] rounded-full top-10 left-10"></div>
        <div className="absolute w-80 h-80 bg-yellow-200 opacity-30 blur-[120px] rounded-full bottom-10 right-10"></div>
      </div>

      {/* Icon Pattern Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-[-10%] flex flex-col gap-16">
          {renderBackgroundIcons()}
        </div>
      </div>

      <div className="relative">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col items-center justify-center text-center px-4">
          <article className="backdrop-blur-sm py-6 px-8 rounded-2xl w-full max-w-3xl relative">
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-4xl md:text-5xl font-bold text-gray-900"
              >
                Delicious, Simple & Quick{" "}
                <span className="text-red-400">Recipes</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
                className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto"
              >
                Discover thousands of mouth-watering recipes tailored to your
                taste. Search, explore, and cook with ease.
              </motion.p>

              <ProcessSteps />
            </div>

            <div className="flex justify-center pt-10">
              <motion.button
                onClick={handleScrollClick}
                animate={{ y: [0, 10, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 1.5,
                  ease: "easeInOut",
                }}
                className="p-3 rounded-full bg-red-400 transition-all duration-300 hover:bg-red-500 cursor-pointer"
              >
                <ChevronsDown size={24} className="text-white" />
              </motion.button>
            </div>
          </article>
        </section>

        <section ref={dragDropRef} className="min-h-screen pt-20">
          <DragDropSection />
        </section>
      </div>
    </div>
  );
};

export default Home;
//************************************************

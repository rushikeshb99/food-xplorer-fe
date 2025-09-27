// import { motion } from "framer-motion";
// import { useRef } from "react";
// import {
//   ChefHat,
//   Utensils,
//   Salad,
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

// const About = () => {
//   const aboutRef = useRef(null);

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
//           <motion.div
//             key={`${rowIndex}-${iconIndex}`}
//             animate={{ y: [0, -10, 0] }}
//             transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
//           >
//             <Icon
//               size={24}
//               className="text-gray-400 opacity-50"
//               strokeWidth={1}
//             />
//           </motion.div>
//         ))}
//       </div>
//     ));
//   };

//   return (
//     <div className="relative min-h-screen overflow-x-hidden">
//       {/* Blurry Gradient Background */}
//       {/* <div className="fixed inset-0 overflow-hidden -z-20">
//         <div className="absolute w-96 h-96 bg-yellow-200 opacity-30 blur-[120px] rounded-full top-10 left-10"></div>
//         <div className="absolute w-80 h-80 bg-yellow-200 opacity-30 blur-[120px] rounded-full bottom-10 right-10"></div>
//       </div> */}

//       {/* Floating Food Icons */}
//       <div className="fixed inset-0 -z-10">
//         <div className="absolute inset-[-10%] flex flex-col gap-16">
//           {renderBackgroundIcons()}
//         </div>
//       </div>

//       {/* About Section */}
//       <section
//         ref={aboutRef}
//         className="min-h-screen flex flex-col items-center justify-center text-center px-4"
//       >
//         <article className="backdrop-blur-sm py-6 px-8 rounded-2xl w-full max-w-3xl relative">
//           <div className="space-y-6">
//             <motion.h1
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8, ease: "easeOut" }}
//               className="text-4xl md:text-5xl font-bold text-gray-900"
//             >
//               About <span className="text-red-400">Food Xplorer</span>
//             </motion.h1>

//             <motion.p
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
//               className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto"
//             >
//               Food Xplorer is your ultimate recipe discovery platform! Easily
//               search, sort, and filter ingredients, then drag and drop them to
//               generate delicious recipes tailored to your selection.
//             </motion.p>

//             <div className="flex justify-center gap-12 pt-6">
//               {[
//                 { icon: Salad, text: "Pick Ingredients" },
//                 { icon: Utensils, text: "Mix & Match" },
//                 { icon: ChefHat, text: "Get Recipes" },
//               ].map((step, index) => (
//                 <motion.div
//                   key={index}
//                   initial={{ opacity: 0, y: 30 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{
//                     duration: 0.8,
//                     ease: "easeOut",
//                     delay: 0.3 + index * 0.2,
//                   }}
//                   className="flex flex-col items-center gap-2"
//                 >
//                   <step.icon size={40} className="text-red-400" />
//                   <p className="text-lg font-semibold text-gray-700">
//                     {step.text}
//                   </p>
//                 </motion.div>
//               ))}
//             </div>
//           </div>
//         </article>
//       </section>
//     </div>
//   );
// };

// export default About;

import { motion } from "framer-motion";
import {
  ChefHat,
  Utensils,
  Salad,
  Apple,
  Pizza,
  IceCream,
  Popcorn,
  Sandwich,
  CupSoda,
  Lollipop,
} from "lucide-react";

const foodIcons = [
  Apple,
  Pizza,
  IceCream,
  Popcorn,
  Sandwich,
  CupSoda,
  Lollipop,
];

const About = () => {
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
    <div className="relative h-screen overflow-hidden flex justify-center items-center">
      {/* Blurry Gradient Background */}
      <div className="fixed inset-0 overflow-hidden -z-20">
        <div className="absolute w-96 h-96 bg-yellow-200 opacity-30 blur-[120px] rounded-full top-10 left-10"></div>
        <div className="absolute w-80 h-80 bg-yellow-200 opacity-30 blur-[120px] rounded-full bottom-10 right-10"></div>
      </div>

      {/* Floating Food Icons */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-[-10%] flex flex-col gap-16">
          {renderBackgroundIcons()}
        </div>
      </div>

      {/* About Section */}
      <section className="text-center px-4">
        <article className="backdrop-blur-sm py-6 px-8 rounded-2xl w-full max-w-3xl relative">
          <div className="space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-4xl md:text-5xl font-bold text-gray-900"
            >
              About <span className="text-red-400">Food Xplorer</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
              className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto"
            >
              Food Xplorer is your ultimate recipe discovery platform! Easily
              search, sort, and filter ingredients, then drag and drop them to
              generate delicious recipes tailored to your selection.
            </motion.p>

            <div className="flex justify-center gap-12 pt-6">
              {[
                { icon: Salad, text: "Pick Ingredients" },
                { icon: Utensils, text: "Mix & Match" },
                { icon: ChefHat, text: "Get Recipes" },
              ].map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.8,
                    ease: "easeOut",
                    delay: 0.3 + index * 0.2,
                  }}
                  className="flex flex-col items-center gap-2"
                >
                  <step.icon size={40} className="text-red-400" />
                  <p className="text-lg font-semibold text-gray-700">
                    {step.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </article>
      </section>
    </div>
  );
};

export default About;

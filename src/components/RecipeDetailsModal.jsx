/* eslint-disable react/prop-types */
//* v1 *************************************************************
// import { motion, AnimatePresence } from "framer-motion";
// import { X } from "lucide-react";

// const RecipeDetailsModal = ({ recipe, onClose }) => {
//   if (!recipe) return null;
//   console.log(recipe);

//   return (
//     <AnimatePresence>
//       <motion.div
//         className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//       >
//         <motion.div
//           className="bg-white rounded-2xl shadow-lg max-w-3xl w-full p-6 overflow-y-auto max-h-[90vh]"
//           initial={{ y: 100, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           exit={{ y: 100, opacity: 0 }}
//           transition={{ type: "spring", stiffness: 300 }}
//         >
//           <div className="flex justify-between items-center mb-4">
//             <h2 className="text-2xl font-bold">{recipe?.data?.title}</h2>
//             <button onClick={onClose}>
//               <X size={24} />
//             </button>
//           </div>

//           <img
//             src={recipe?.data?.image}
//             alt={recipe?.data?.title}
//             className="w-full rounded-xl mb-4"
//           />

//           <div className="grid grid-cols-2 gap-4">
//             <p>
//               <strong>Ready in:</strong> {recipe?.data?.readyInMinutes} minutes
//             </p>
//             <p>
//               <strong>Servings:</strong> {recipe?.data?.servings}
//             </p>
//             <p>
//               <strong>Vegetarian:</strong>{" "}
//               {recipe?.data?.vegetarian ? "Yes" : "No"}
//             </p>
//             <p>
//               <strong>Vegan:</strong> {recipe?.data?.vegan ? "Yes" : "No"}
//             </p>
//           </div>

//           <div className="mt-4">
//             <h3 className="text-lg font-semibold mb-2">Ingredients:</h3>
//             <ul className="list-disc pl-5 space-y-1">
//               {recipe?.data?.extendedIngredients?.map((ingredient, idx) => (
//                 <li key={idx}>
//                   {ingredient.original} ({ingredient.amount} {ingredient.unit})
//                 </li>
//               ))}
//             </ul>
//           </div>

//           <div className="mt-4">
//             <h3 className="text-lg font-semibold mb-2">Nutritional Info:</h3>
//             <div className="grid grid-cols-2 gap-2">
//               {["Calories", "Fat", "Carbohydrates", "Protein"].map(
//                 (nutrient) => {
//                   const info = recipe?.data?.nutrition?.nutrients.find(
//                     (n) => n.name === nutrient
//                   );
//                   return (
//                     <p key={nutrient}>
//                       <strong>{nutrient}:</strong> {info?.amount} {info?.unit}
//                     </p>
//                   );
//                 }
//               )}
//             </div>
//           </div>

//           <div className="mt-4">
//             <h3 className="text-lg font-semibold mb-2">Instructions:</h3>
//             <p className="text-gray-700">{recipe?.data?.instructions}</p>
//           </div>
//         </motion.div>
//       </motion.div>
//     </AnimatePresence>
//   );
// };

// export default RecipeDetailsModal;
//* ****************************************************************

//* v2 *************************************************************
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   X,
//   Clock,
//   Users,
//   Leaf,
//   Utensils,
//   Loader2,
//   ChefHat,
// } from "lucide-react";

// const RecipeDetailsModal = ({ recipe, loading, onClose }) => {
//   return (
//     <AnimatePresence>
//       <motion.div
//         className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         onClick={onClose}
//       >
//         <motion.div
//           className="bg-gradient-to-br from-white to-amber-50/90 rounded-2xl shadow-2xl max-w-4xl w-full overflow-hidden"
//           initial={{ y: 50, opacity: 0, scale: 0.9 }}
//           animate={{ y: 0, opacity: 1, scale: 1 }}
//           exit={{ y: 50, opacity: 0, scale: 0.9 }}
//           transition={{
//             type: "spring",
//             damping: 25,
//             stiffness: 300,
//           }}
//           onClick={(e) => e.stopPropagation()}
//         >
//           {loading ? (
//             <div className="flex flex-col items-center justify-center py-16">
//               <motion.div
//                 initial={{ scale: 0.8, opacity: 0 }}
//                 animate={{ scale: 1, opacity: 1 }}
//                 transition={{ delay: 0.2 }}
//               >
//                 <Loader2
//                   size={48}
//                   className="text-orange-500 animate-spin mb-4"
//                 />
//               </motion.div>
//               <motion.p
//                 className="text-lg font-medium text-gray-700"
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ delay: 0.3 }}
//               >
//                 Loading recipe details...
//               </motion.p>
//             </div>
//           ) : (
//             <>
//               <div className="relative">
//                 <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/60 to-transparent z-10"></div>
//                 <img
//                   src={recipe?.data?.image}
//                   alt={recipe?.data?.title}
//                   className="w-full h-64 object-cover"
//                 />
//                 <button
//                   onClick={onClose}
//                   className="absolute top-3 right-3 z-20 bg-white/20 backdrop-blur-sm rounded-full p-2 hover:bg-white/40 transition-colors duration-200"
//                 >
//                   <X size={24} className="text-white" />
//                 </button>
//                 <div className="absolute bottom-4 left-6 z-20">
//                   <motion.h2
//                     className="text-2xl md:text-3xl font-bold text-white drop-shadow-md"
//                     initial={{ x: -20, opacity: 0 }}
//                     animate={{ x: 0, opacity: 1 }}
//                     transition={{ delay: 0.1 }}
//                   >
//                     {recipe?.data?.title}
//                   </motion.h2>
//                 </div>
//               </div>

//               <div className="p-6 overflow-y-auto max-h-[calc(90vh-16rem)]">
//                 <div className="flex flex-wrap gap-4 mb-6 bg-white/80 backdrop-blur-sm p-3 rounded-xl shadow-sm">
//                   <motion.div
//                     className="flex items-center gap-2 px-3 py-1.5 bg-orange-100 rounded-full"
//                     initial={{ opacity: 0, y: 10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ delay: 0.2 }}
//                   >
//                     <Clock size={18} className="text-orange-500" />
//                     <span className="text-orange-800 font-medium">
//                       {recipe?.data?.readyInMinutes} mins
//                     </span>
//                   </motion.div>

//                   <motion.div
//                     className="flex items-center gap-2 px-3 py-1.5 bg-yellow-100 rounded-full"
//                     initial={{ opacity: 0, y: 10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ delay: 0.3 }}
//                   >
//                     <Users size={18} className="text-yellow-600" />
//                     <span className="text-yellow-800 font-medium">
//                       Serves {recipe?.data?.servings}
//                     </span>
//                   </motion.div>

//                   {recipe?.data?.vegetarian && (
//                     <motion.div
//                       className="flex items-center gap-2 px-3 py-1.5 bg-green-100 rounded-full"
//                       initial={{ opacity: 0, y: 10 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       transition={{ delay: 0.4 }}
//                     >
//                       <Leaf size={18} className="text-green-500" />
//                       <span className="text-green-800 font-medium">
//                         Vegetarian
//                       </span>
//                     </motion.div>
//                   )}

//                   {recipe?.data?.vegan && (
//                     <motion.div
//                       className="flex items-center gap-2 px-3 py-1.5 bg-emerald-100 rounded-full"
//                       initial={{ opacity: 0, y: 10 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       transition={{ delay: 0.5 }}
//                     >
//                       <Leaf size={18} className="text-emerald-500" />
//                       <span className="text-emerald-800 font-medium">
//                         Vegan
//                       </span>
//                     </motion.div>
//                   )}
//                 </div>

//                 <div className="grid md:grid-cols-2 gap-6">
//                   <motion.div
//                     initial={{ opacity: 0, x: -10 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ delay: 0.3 }}
//                   >
//                     <div className="flex items-center gap-2 mb-3">
//                       <div className="bg-amber-100 p-1.5 rounded-lg">
//                         <Utensils size={20} className="text-amber-600" />
//                       </div>
//                       <h3 className="text-lg font-semibold text-gray-800">
//                         Ingredients
//                       </h3>
//                     </div>
//                     <div className="bg-white/70 p-4 rounded-xl shadow-sm">
//                       <ul className="space-y-2">
//                         {recipe?.data?.extendedIngredients?.map(
//                           (ingredient, idx) => (
//                             <motion.li
//                               key={idx}
//                               initial={{ opacity: 0, y: 5 }}
//                               animate={{ opacity: 1, y: 0 }}
//                               transition={{ delay: 0.1 + idx * 0.05 }}
//                               className="flex items-start gap-2 pb-2 border-b border-amber-100 last:border-0"
//                             >
//                               <span className="text-amber-500 font-bold mt-0.5">
//                                 •
//                               </span>
//                               <span className="text-gray-700">
//                                 {ingredient.original}
//                                 <span className="text-gray-500 text-sm">
//                                   {" "}
//                                   ({ingredient.amount} {ingredient.unit})
//                                 </span>
//                               </span>
//                             </motion.li>
//                           )
//                         )}
//                       </ul>
//                     </div>

//                     <div className="mt-6">
//                       <div className="flex items-center gap-2 mb-3">
//                         <div className="bg-blue-100 p-1.5 rounded-lg">
//                           <div className="text-blue-600">🍽️</div>
//                         </div>
//                         <h3 className="text-lg font-semibold text-gray-800">
//                           Nutrition Facts
//                         </h3>
//                       </div>
//                       <div className="bg-white/70 p-4 rounded-xl shadow-sm grid grid-cols-2 gap-3">
//                         {[
//                           "Calories",
//                           "Fat",
//                           "Carbohydrates",
//                           "Protein",
//                           "Fiber",
//                           "Sugar",
//                         ].map((nutrient, idx) => {
//                           const info = recipe?.data?.nutrition?.nutrients.find(
//                             (n) => n.name === nutrient
//                           );
//                           if (!info) return null;
//                           return (
//                             <motion.div
//                               key={nutrient}
//                               initial={{ opacity: 0, scale: 0.95 }}
//                               animate={{ opacity: 1, scale: 1 }}
//                               transition={{ delay: 0.2 + idx * 0.1 }}
//                               className="bg-gradient-to-br from-blue-50 to-white rounded-lg p-2 shadow-sm"
//                             >
//                               <div className="text-sm text-blue-600 font-medium">
//                                 {nutrient}
//                               </div>
//                               <div className="text-gray-700 font-bold">
//                                 {info?.amount} {info?.unit}
//                               </div>
//                             </motion.div>
//                           );
//                         })}
//                       </div>
//                     </div>
//                   </motion.div>

//                   <motion.div
//                     initial={{ opacity: 0, x: 10 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ delay: 0.4 }}
//                   >
//                     <div className="flex items-center gap-2 mb-3">
//                       <div className="bg-red-100 p-1.5 rounded-lg">
//                         <ChefHat size={20} className="text-red-500" />
//                       </div>
//                       <h3 className="text-lg font-semibold text-gray-800">
//                         Instructions
//                       </h3>
//                     </div>
//                     <div className="bg-white/70 p-4 rounded-xl shadow-sm">
//                       {recipe?.data?.analyzedInstructions &&
//                       recipe.data.analyzedInstructions.length > 0 ? (
//                         <ol className="space-y-4">
//                           {recipe.data.analyzedInstructions[0].steps.map(
//                             (step, idx) => (
//                               <motion.li
//                                 key={idx}
//                                 initial={{ opacity: 0, y: 10 }}
//                                 animate={{ opacity: 1, y: 0 }}
//                                 transition={{ delay: 0.2 + idx * 0.1 }}
//                                 className="flex gap-3"
//                               >
//                                 <div className="flex-shrink-0 bg-gradient-to-br from-red-400 to-orange-400 text-white font-bold rounded-full w-6 h-6 flex items-center justify-center">
//                                   {idx + 1}
//                                 </div>
//                                 <div className="text-gray-700">{step.step}</div>
//                               </motion.li>
//                             )
//                           )}
//                         </ol>
//                       ) : (
//                         <p className="text-gray-700 whitespace-pre-line">
//                           {recipe?.data?.instructions ||
//                             "No instructions available"}
//                         </p>
//                       )}
//                     </div>
//                   </motion.div>
//                 </div>
//               </div>
//             </>
//           )}
//         </motion.div>
//       </motion.div>
//     </AnimatePresence>
//   );
// };

// export default RecipeDetailsModal;
//* ****************************************************************

//* v3 *************************************************************
// import { motion, AnimatePresence } from "framer-motion";
// import { useState, useEffect, useRef } from "react";
// import {
//   X,
//   Clock,
//   Users,
//   Leaf,
//   Utensils,
//   Loader2,
//   ChefHat,
// } from "lucide-react";

// const RecipeDetailsModal = ({ recipe, loading, onClose }) => {
//   const [isScrolled, setIsScrolled] = useState(false);
//   const contentRef = useRef(null);

//   // Track scroll position and update state
//   useEffect(() => {
//     const handleScroll = () => {
//       if (!contentRef.current) return;

//       // Consider "scrolled" when user has scrolled down more than 50px
//       setIsScrolled(contentRef.current.scrollTop > 50);
//     };

//     const contentElement = contentRef.current;
//     if (contentElement) {
//       contentElement.addEventListener("scroll", handleScroll);
//     }

//     return () => {
//       if (contentElement) {
//         contentElement.removeEventListener("scroll", handleScroll);
//       }
//     };
//   }, []);

//   return (
//     <AnimatePresence>
//       <motion.div
//         className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         onClick={onClose}
//       >
//         <motion.div
//           className="bg-gradient-to-br from-white to-amber-50/90 rounded-2xl shadow-2xl max-w-4xl w-full overflow-hidden"
//           initial={{ y: 50, opacity: 0, scale: 0.9 }}
//           animate={{ y: 0, opacity: 1, scale: 1 }}
//           exit={{ y: 50, opacity: 0, scale: 0.9 }}
//           transition={{
//             type: "spring",
//             damping: 25,
//             stiffness: 300,
//           }}
//           onClick={(e) => e.stopPropagation()}
//         >
//           {loading ? (
//             <div className="flex flex-col items-center justify-center py-16">
//               <motion.div
//                 initial={{ scale: 0.8, opacity: 0 }}
//                 animate={{ scale: 1, opacity: 1 }}
//                 transition={{ delay: 0.2 }}
//               >
//                 <Loader2
//                   size={48}
//                   className="text-orange-500 animate-spin mb-4"
//                 />
//               </motion.div>
//               <motion.p
//                 className="text-lg font-medium text-gray-700"
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ delay: 0.3 }}
//               >
//                 Loading recipe details...
//               </motion.p>
//             </div>
//           ) : (
//             <>
//               <div className="relative">
//                 <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/60 to-transparent z-10"></div>
//                 <motion.img
//                   src={recipe?.data?.image}
//                   alt={recipe?.data?.title}
//                   className="w-full object-cover"
//                   initial={{ height: "400px" }}
//                   animate={{ height: isScrolled ? "200px" : "400px" }}
//                   transition={{ duration: 0.3 }}
//                 />
//                 <button
//                   onClick={onClose}
//                   className="absolute top-3 right-3 z-20 bg-white/20 backdrop-blur-sm rounded-full p-2 hover:bg-white/40 transition-colors duration-200"
//                 >
//                   <X size={24} className="text-white" />
//                 </button>
//                 <div className="absolute bottom-4 left-6 z-20">
//                   <motion.h2
//                     className="text-2xl md:text-3xl font-bold text-white drop-shadow-md"
//                     initial={{ x: -20, opacity: 0 }}
//                     animate={{ x: 0, opacity: 1 }}
//                     transition={{ delay: 0.1 }}
//                   >
//                     {recipe?.data?.title}
//                   </motion.h2>
//                 </div>
//               </div>

//               <div
//                 ref={contentRef}
//                 className="p-6 overflow-y-auto max-h-[calc(90vh-16rem)]"
//               >
//                 <div className="flex flex-wrap gap-4 mb-6 bg-white/80 backdrop-blur-sm p-3 rounded-xl shadow-sm">
//                   <motion.div
//                     className="flex items-center gap-2 px-3 py-1.5 bg-orange-100 rounded-full"
//                     initial={{ opacity: 0, y: 10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ delay: 0.2 }}
//                   >
//                     <Clock size={18} className="text-orange-500" />
//                     <span className="text-orange-800 font-medium">
//                       {recipe?.data?.readyInMinutes} mins
//                     </span>
//                   </motion.div>

//                   <motion.div
//                     className="flex items-center gap-2 px-3 py-1.5 bg-yellow-100 rounded-full"
//                     initial={{ opacity: 0, y: 10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ delay: 0.3 }}
//                   >
//                     <Users size={18} className="text-yellow-600" />
//                     <span className="text-yellow-800 font-medium">
//                       Serves {recipe?.data?.servings}
//                     </span>
//                   </motion.div>

//                   {recipe?.data?.vegetarian && (
//                     <motion.div
//                       className="flex items-center gap-2 px-3 py-1.5 bg-green-100 rounded-full"
//                       initial={{ opacity: 0, y: 10 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       transition={{ delay: 0.4 }}
//                     >
//                       <Leaf size={18} className="text-green-500" />
//                       <span className="text-green-800 font-medium">
//                         Vegetarian
//                       </span>
//                     </motion.div>
//                   )}

//                   {recipe?.data?.vegan && (
//                     <motion.div
//                       className="flex items-center gap-2 px-3 py-1.5 bg-emerald-100 rounded-full"
//                       initial={{ opacity: 0, y: 10 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       transition={{ delay: 0.5 }}
//                     >
//                       <Leaf size={18} className="text-emerald-500" />
//                       <span className="text-emerald-800 font-medium">
//                         Vegan
//                       </span>
//                     </motion.div>
//                   )}
//                 </div>

//                 <div className="grid md:grid-cols-2 gap-6">
//                   <motion.div
//                     initial={{ opacity: 0, x: -10 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ delay: 0.3 }}
//                   >
//                     <div className="flex items-center gap-2 mb-3">
//                       <div className="bg-amber-100 p-1.5 rounded-lg">
//                         <Utensils size={20} className="text-amber-600" />
//                       </div>
//                       <h3 className="text-lg font-semibold text-gray-800">
//                         Ingredients
//                       </h3>
//                     </div>
//                     <div className="bg-white/70 p-4 rounded-xl shadow-sm">
//                       <ul className="space-y-2">
//                         {recipe?.data?.extendedIngredients?.map(
//                           (ingredient, idx) => (
//                             <motion.li
//                               key={idx}
//                               initial={{ opacity: 0, y: 5 }}
//                               animate={{ opacity: 1, y: 0 }}
//                               transition={{ delay: 0.1 + idx * 0.05 }}
//                               className="flex items-start gap-2 pb-2 border-b border-amber-100 last:border-0"
//                             >
//                               <span className="text-amber-500 font-bold mt-0.5">
//                                 •
//                               </span>
//                               <span className="text-gray-700">
//                                 {ingredient.original}
//                                 <span className="text-gray-500 text-sm">
//                                   {" "}
//                                   ({ingredient.amount} {ingredient.unit})
//                                 </span>
//                               </span>
//                             </motion.li>
//                           )
//                         )}
//                       </ul>
//                     </div>

//                     <div className="mt-6">
//                       <div className="flex items-center gap-2 mb-3">
//                         <div className="bg-blue-100 p-1.5 rounded-lg">
//                           <div className="text-blue-600">🍽️</div>
//                         </div>
//                         <h3 className="text-lg font-semibold text-gray-800">
//                           Nutrition Facts
//                         </h3>
//                       </div>
//                       <div className="bg-white/70 p-4 rounded-xl shadow-sm grid grid-cols-2 gap-3">
//                         {[
//                           "Calories",
//                           "Fat",
//                           "Carbohydrates",
//                           "Protein",
//                           "Fiber",
//                           "Sugar",
//                         ].map((nutrient, idx) => {
//                           const info = recipe?.data?.nutrition?.nutrients.find(
//                             (n) => n.name === nutrient
//                           );
//                           if (!info) return null;
//                           return (
//                             <motion.div
//                               key={nutrient}
//                               initial={{ opacity: 0, scale: 0.95 }}
//                               animate={{ opacity: 1, scale: 1 }}
//                               transition={{ delay: 0.2 + idx * 0.1 }}
//                               className="bg-gradient-to-br from-blue-50 to-white rounded-lg p-2 shadow-sm"
//                             >
//                               <div className="text-sm text-blue-600 font-medium">
//                                 {nutrient}
//                               </div>
//                               <div className="text-gray-700 font-bold">
//                                 {info?.amount} {info?.unit}
//                               </div>
//                             </motion.div>
//                           );
//                         })}
//                       </div>
//                     </div>
//                   </motion.div>

//                   <motion.div
//                     initial={{ opacity: 0, x: 10 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ delay: 0.4 }}
//                   >
//                     <div className="flex items-center gap-2 mb-3">
//                       <div className="bg-red-100 p-1.5 rounded-lg">
//                         <ChefHat size={20} className="text-red-500" />
//                       </div>
//                       <h3 className="text-lg font-semibold text-gray-800">
//                         Instructions
//                       </h3>
//                     </div>
//                     <div className="bg-white/70 p-4 rounded-xl shadow-sm">
//                       {recipe?.data?.analyzedInstructions &&
//                       recipe.data.analyzedInstructions.length > 0 ? (
//                         <ol className="space-y-4">
//                           {recipe.data.analyzedInstructions[0].steps.map(
//                             (step, idx) => (
//                               <motion.li
//                                 key={idx}
//                                 initial={{ opacity: 0, y: 10 }}
//                                 animate={{ opacity: 1, y: 0 }}
//                                 transition={{ delay: 0.2 + idx * 0.1 }}
//                                 className="flex gap-3"
//                               >
//                                 <div className="flex-shrink-0 bg-gradient-to-br from-red-400 to-orange-400 text-white font-bold rounded-full w-6 h-6 flex items-center justify-center">
//                                   {idx + 1}
//                                 </div>
//                                 <div className="text-gray-700">{step.step}</div>
//                               </motion.li>
//                             )
//                           )}
//                         </ol>
//                       ) : (
//                         <p className="text-gray-700 whitespace-pre-line">
//                           {recipe?.data?.instructions ||
//                             "No instructions available"}
//                         </p>
//                       )}
//                     </div>
//                   </motion.div>
//                 </div>
//               </div>
//             </>
//           )}
//         </motion.div>
//       </motion.div>
//     </AnimatePresence>
//   );
// };

// export default RecipeDetailsModal;
//* ****************************************************************

//* v4 *************************************************************
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import {
  X,
  Clock,
  Users,
  Leaf,
  Utensils,
  Loader2,
  ChefHat,
  ChevronDown,
} from "lucide-react";

const RecipeDetailsModal = ({ recipe, loading, onClose }) => {
  const [showFullContent, setShowFullContent] = useState(false);
  const contentRef = useRef(null);
  const [hasScrolled, setHasScrolled] = useState(false);

  const handleScroll = () => {
    if (contentRef.current) {
      setHasScrolled(contentRef.current.scrollTop > 10);
    }
  };

  useEffect(() => {
    const content = contentRef.current;
    if (content) {
      content.addEventListener("scroll", handleScroll);
      return () => content.removeEventListener("scroll", handleScroll);
    }
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4 sm:p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full overflow-hidden flex flex-col"
          style={{ maxHeight: "90vh" }}
          initial={{ y: 50, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 50, opacity: 0, scale: 0.9 }}
          transition={{
            type: "spring",
            damping: 25,
            stiffness: 300,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {loading ? (
            <div className="flex flex-col items-center justify-center py-16">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <Loader2
                  size={48}
                  className="text-orange-500 animate-spin mb-4"
                />
              </motion.div>
              <motion.p
                className="text-lg font-medium text-gray-700"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                Loading recipe details...
              </motion.p>
            </div>
          ) : (
            <>
              {/* Hero Image Sectiond */}
              {!showFullContent && (
                <motion.div
                  className="relative w-full"
                  initial={{ opacity: 1, height: "70vh" }}
                  animate={{ opacity: 1, height: "70vh" }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/30"></div>
                  <img
                    src={recipe?.data?.image}
                    alt={recipe?.data?.title}
                    className="w-full h-full object-cover"
                  />

                  {/* Recipe title and basic info overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-3 drop-shadow-lg">
                      {recipe?.data?.title}
                    </h2>

                    <div className="flex flex-wrap gap-3 mb-6">
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-white/20 backdrop-blur-sm rounded-full">
                        <Clock size={16} />
                        <span>{recipe?.data?.readyInMinutes} mins</span>
                      </div>

                      <div className="flex items-center gap-2 px-3 py-1.5 bg-white/20 backdrop-blur-sm rounded-full">
                        <Users size={16} />
                        <span>Serves {recipe?.data?.servings}</span>
                      </div>

                      {recipe?.data?.vegetarian && (
                        <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/30 backdrop-blur-sm rounded-full">
                          <Leaf size={16} />
                          <span>Vegetarian</span>
                        </div>
                      )}
                    </div>

                    {/* View Recipe Details Button */}
                    <motion.button
                      className="w-1/2 mx-auto bg-red-400 hover:bg-red-500 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-colors duration-300"
                      onClick={() => setShowFullContent(true)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      View Full Recipe
                      <ChevronDown size={18} />
                    </motion.button>
                  </div>

                  {/* Close button */}
                  <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-20 bg-black/30 backdrop-blur-sm rounded-full p-2 hover:bg-black/50 transition-colors duration-200"
                  >
                    <X size={24} className="text-white" />
                  </button>
                </motion.div>
              )}

              {/* Recipe Content Section */}
              <AnimatePresence>
                {showFullContent && (
                  <motion.div
                    className="flex flex-col h-full"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Mini header with small image when in content view */}
                    <div className="relative h-24 bg-red-400 flex items-center justify-between px-6">
                      <div className="flex items-center gap-4">
                        <div className="h-16 w-16 rounded-lg overflow-hidden shadow-lg">
                          <img
                            src={recipe?.data?.image}
                            alt={recipe?.data?.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <h2 className="text-xl font-bold text-white line-clamp-2">
                          {recipe?.data?.title}
                        </h2>
                      </div>

                      {/* Close button in content view */}
                      <button
                        onClick={onClose}
                        className="rounded-full p-2 bg-white/20 hover:bg-white/30 transition-colors"
                      >
                        <X size={20} className="text-white" />
                      </button>
                    </div>

                    {/* Scrollable content */}
                    <div
                      ref={contentRef}
                      className="overflow-y-auto flex-grow"
                      style={{
                        maxHeight: "calc(90vh - 96px)",
                        overscrollBehavior: "contain",
                      }}
                    >
                      <div className="p-6">
                        <div className="flex flex-wrap gap-4 mb-6 bg-amber-50 p-4 rounded-xl shadow-sm">
                          <motion.div
                            className="flex items-center gap-2 px-3 py-1.5 bg-orange-100 rounded-full"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                          >
                            <Clock size={18} className="text-orange-500" />
                            <span className="text-orange-800 font-medium">
                              {recipe?.data?.readyInMinutes} mins
                            </span>
                          </motion.div>

                          <motion.div
                            className="flex items-center gap-2 px-3 py-1.5 bg-yellow-100 rounded-full"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                          >
                            <Users size={18} className="text-yellow-600" />
                            <span className="text-yellow-800 font-medium">
                              Serves {recipe?.data?.servings}
                            </span>
                          </motion.div>

                          {recipe?.data?.vegetarian && (
                            <motion.div
                              className="flex items-center gap-2 px-3 py-1.5 bg-green-100 rounded-full"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.4 }}
                            >
                              <Leaf size={18} className="text-green-500" />
                              <span className="text-green-800 font-medium">
                                Vegetarian
                              </span>
                            </motion.div>
                          )}

                          {recipe?.data?.vegan && (
                            <motion.div
                              className="flex items-center gap-2 px-3 py-1.5 bg-emerald-100 rounded-full"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.5 }}
                            >
                              <Leaf size={18} className="text-emerald-500" />
                              <span className="text-emerald-800 font-medium">
                                Vegan
                              </span>
                            </motion.div>
                          )}

                          {/* Return to image view button */}
                          <motion.button
                            className="ml-auto flex items-center gap-1 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                            onClick={() => setShowFullContent(false)}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                          >
                            <span className="text-gray-700">See photo</span>
                          </motion.button>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                          >
                            <div className="flex items-center gap-2 mb-3">
                              <div className="bg-amber-100 p-1.5 rounded-lg">
                                <Utensils
                                  size={20}
                                  className="text-amber-600"
                                />
                              </div>
                              <h3 className="text-lg font-semibold text-gray-800">
                                Ingredients
                              </h3>
                            </div>
                            <div className="bg-white p-4 rounded-xl shadow-sm border border-amber-100">
                              <ul className="space-y-2">
                                {recipe?.data?.extendedIngredients?.map(
                                  (ingredient, idx) => (
                                    <motion.li
                                      key={idx}
                                      initial={{ opacity: 0, y: 5 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      transition={{ delay: 0.1 + idx * 0.05 }}
                                      className="flex items-start gap-2 pb-2 border-b border-amber-100 last:border-0"
                                    >
                                      <span className="text-amber-500 font-bold mt-0.5">
                                        •
                                      </span>
                                      <span className="text-gray-700">
                                        {ingredient.original}
                                        <span className="text-gray-500 text-sm">
                                          {" "}
                                          ({ingredient.amount} {ingredient.unit}
                                          )
                                        </span>
                                      </span>
                                    </motion.li>
                                  )
                                )}
                              </ul>
                            </div>

                            <div className="mt-6">
                              <div className="flex items-center gap-2 mb-3">
                                <div className="bg-blue-100 p-1.5 rounded-lg">
                                  <div className="text-blue-600">🍽️</div>
                                </div>
                                <h3 className="text-lg font-semibold text-gray-800">
                                  Nutrition Facts
                                </h3>
                              </div>
                              <div className="bg-white p-4 rounded-xl shadow-sm border border-blue-50 grid grid-cols-2 gap-3">
                                {[
                                  "Calories",
                                  "Fat",
                                  "Carbohydrates",
                                  "Protein",
                                  "Fiber",
                                  "Sugar",
                                ].map((nutrient, idx) => {
                                  const info =
                                    recipe?.data?.nutrition?.nutrients.find(
                                      (n) => n.name === nutrient
                                    );
                                  if (!info) return null;
                                  return (
                                    <motion.div
                                      key={nutrient}
                                      initial={{ opacity: 0, scale: 0.95 }}
                                      animate={{ opacity: 1, scale: 1 }}
                                      transition={{ delay: 0.2 + idx * 0.1 }}
                                      className="bg-gradient-to-br from-blue-50 to-white rounded-lg p-2 shadow-sm border border-blue-100"
                                    >
                                      <div className="text-sm text-blue-600 font-medium">
                                        {nutrient}
                                      </div>
                                      <div className="text-gray-700 font-bold">
                                        {info?.amount} {info?.unit}
                                      </div>
                                    </motion.div>
                                  );
                                })}
                              </div>
                            </div>
                          </motion.div>

                          <motion.div
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 }}
                          >
                            <div className="flex items-center gap-2 mb-3">
                              <div className="bg-red-100 p-1.5 rounded-lg">
                                <ChefHat size={20} className="text-red-500" />
                              </div>
                              <h3 className="text-lg font-semibold text-gray-800">
                                Instructions
                              </h3>
                            </div>
                            <div className="bg-white p-4 rounded-xl shadow-sm border border-red-100">
                              {recipe?.data?.analyzedInstructions &&
                              recipe.data.analyzedInstructions.length > 0 ? (
                                <ol className="space-y-4">
                                  {recipe.data.analyzedInstructions[0].steps.map(
                                    (step, idx) => (
                                      <motion.li
                                        key={idx}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.2 + idx * 0.1 }}
                                        className="flex gap-3"
                                      >
                                        <div className="flex-shrink-0 bg-gradient-to-br from-red-400 to-orange-400 text-white font-bold rounded-full w-6 h-6 flex items-center justify-center">
                                          {idx + 1}
                                        </div>
                                        <div className="text-gray-700">
                                          {step.step}
                                        </div>
                                      </motion.li>
                                    )
                                  )}
                                </ol>
                              ) : (
                                <p className="text-gray-700 whitespace-pre-line">
                                  {recipe?.data?.instructions ||
                                    "No instructions available"}
                                </p>
                              )}
                            </div>
                          </motion.div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default RecipeDetailsModal;
//* ****************************************************************

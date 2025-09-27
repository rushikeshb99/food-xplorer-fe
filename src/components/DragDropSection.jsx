/* eslint-disable react/prop-types */
//* v1 ***********************************************
// import { useState } from "react";
// import { useDrag, useDrop } from "react-dnd";
// import { motion } from "framer-motion";
// import { Info } from "lucide-react";

// import "../App.css";

// import PotImg from "../assets/pot.svg";
// import PlateImg from "../assets/plate.svg";
// import MixerImg from "../assets/mixer.svg";

// const IngredientCard = ({ index }) => {
//   const [{ isDragging }, drag] = useDrag(() => ({
//     type: "ingredient",
//     item: {
//       name: "Seasoning",
//       id: index,
//       imageurl:
//         "https://cdn11.bigcommerce.com/s-dd74nsspbq/images/stencil/1280x1280/products/725/4881/all-purpose__92762.1729060283.jpg?c=1",
//     },
//     collect: (monitor) => ({
//       isDragging: monitor.isDragging(),
//     }),
//   }));

//   return (
//     //*v1
//     // <div
//     //   ref={drag}
//     //   className={`group relative flex flex-col w-1/5 bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-grab active:cursor-grabbing ${
//     //     isDragging ? "opacity-50" : "opacity-100"
//     //   }`}
//     // >

//     //* v2
//     // <div
//     //   ref={drag}
//     //   className={`group relative flex flex-col w-1/5 bg-white/80 backdrop-blur-lg rounded-lg overflow-hidden shadow-md hover:shadow-xl transform transition-all duration-300 hover:scale-105 ${
//     //     isDragging ? "opacity-50" : "opacity-100"
//     //   }`}
//     // >
//     <motion.div
//       ref={drag}
//       whileHover={{ scale: 1.05 }}
//       whileTap={{ scale: 0.9 }}
//       transition={{ duration: 0.2 }}
//       className={`group relative flex flex-col w-1/5 bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-grab active:cursor-grabbing ${
//         isDragging ? "opacity-50" : "opacity-100"
//       }`}
//     >
//       <button className="absolute top-2 right-2 p-1 rounded-full bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-black/70 z-10">
//         <Info className="w-3 h-3 text-white" />
//       </button>

//       <div className="w-full aspect-square">
//         <img
//           src="https://cdn11.bigcommerce.com/s-dd74nsspbq/images/stencil/1280x1280/products/725/4881/all-purpose__92762.1729060283.jpg?c=1"
//           className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
//           alt="Ingredient"
//         />
//       </div>

//       <div className="px-2 py-1">
//         <h3 className="font-medium text-slate-800 truncate">Seasoning</h3>
//       </div>
//       {/* </div> */}
//     </motion.div>
//   );
// };

// const DragDropSection = () => {
//   const [animationStep, setAnimationStep] = useState("idle");
//   const [droppedIngredients, setDroppedIngredients] = useState([]);

//   const getAggregatedIngredients = () => {
//     const ingredientCounts = {};
//     droppedIngredients.forEach((ingredient) => {
//       ingredientCounts[ingredient.name] =
//         (ingredientCounts[ingredient.name] || 0) + 1;
//     });
//     return Object.entries(ingredientCounts);
//   };

//   const handleRemoveIngredient = (ingredientName) => {
//     setDroppedIngredients((prev) => {
//       const index = prev.findIndex(
//         (ingredient) => ingredient.name === ingredientName
//       );
//       if (index !== -1) {
//         const updatedIngredients = [...prev];
//         updatedIngredients.splice(index, 1);
//         return updatedIngredients;
//       }
//       return prev;
//     });
//   };

//   const [{ isOver }, drop] = useDrop(() => ({
//     accept: "ingredient",
//     drop: (item) => {
//       console.log("Item dropped:", item);
//       setDroppedIngredients((prev) => [...prev, item]);
//       setAnimationStep("cooking");
//     },
//     collect: (monitor) => ({
//       isOver: monitor.isOver(),
//     }),
//   }));

//   const renderCookingState = () => {
//     switch (animationStep) {
//       case "idle":
//         return <img className="w-40 h-40" src={PotImg} alt="Pot" />;
//       case "shaking":
//         return (
//           <img
//             className="w-40 h-40 inner-animate-shake"
//             src={PotImg}
//             alt="Pot"
//           />
//         );
//       case "cooking":
//         return (
//           <img
//             className="w-40 h-40 inner-animate-shake"
//             src={MixerImg}
//             alt="Mixer"
//           />
//         );
//       case "done":
//         return <img className="w-40 h-40" src={PlateImg} alt="Plate" />;
//       default:
//         return null;
//     }
//   };

//   const renderCookingStateText = () => {
//     if (isOver) return "Adding ingredient...";
//     switch (animationStep) {
//       case "cooking":
//         return "Mixing ingredients...";
//       case "done":
//         return "Dish is ready!";
//       default:
//         return "Drop ingredients here";
//     }
//   };

//   if (isOver && animationStep === "idle") {
//     setAnimationStep("shaking");
//   } else if (!isOver && animationStep === "shaking") {
//     setAnimationStep("idle");
//   }

//   return (
//     <section className="w-full flex flex-row gap-4 items-start">
//       <article className="w-1/2 bg-white/70 shadow border border-slate-200 p-4 rounded-xl">
//         <div className="flex flex-wrap items-center justify-center gap-10">
//           {Array.from({ length: 12 }).map((_, index) => (
//             <IngredientCard key={index} index={index} />
//           ))}
//         </div>
//       </article>

//       <article className="w-1/2">
//         {/* v1 */}
//         {/* <div
//           ref={drop}
//           className={`flex flex-col items-center justify-center min-h-[400px] p-8 rounded-xl border-2 border-dashed transition-all duration-500 ${
//             isOver
//               ? "border-blue-500 bg-blue-50"
//               : "border-slate-300 bg-white/70"
//           }`}
//         > */}

//         {/* v2 */}
//         <div
//           ref={drop}
//           className={`flex flex-col items-center justify-center bg-white/80 min-h-[400px] p-8 rounded-xl border-2 border-dashed transition-all duration-500 ${
//             isOver
//               ? "border-yellow-100 shadow-lg"
//               : "border-slate-300 backdrop-blur-md"
//           }`}
//         >
//           <h2 className="text-xl text-center font-bold text-gray-700 mb-6">
//             Recipe Generator
//           </h2>
//           <div className="flex flex-col items-center gap-4">
//             {renderCookingState()}
//             <p className="text-lg font-medium text-slate-700">
//               {renderCookingStateText()}
//             </p>
//           </div>

//           {droppedIngredients.length > 0 && (
//             <div className="w-full mt-6">
//               <h4 className="text-md text-start font-semibold text-gray-600 mb-3">
//                 Ingredients Added:
//               </h4>
//               <div className="flex flex-wrap gap-2 justify-start max-h-32 overflow-y-auto border border-gray-300 rounded p-3 w-full scrollbar-thin">
//                 {getAggregatedIngredients().map(([name, count], index) => {
//                   const ingredient = droppedIngredients.find(
//                     (item) => item.name === name
//                   );
//                   return (
//                     <div
//                       key={index}
//                       className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm font-medium gap-2"
//                     >
//                       {ingredient?.imageurl && (
//                         <img
//                           src={ingredient.imageurl}
//                           alt={name}
//                           className="w-6 h-6 rounded-full object-cover"
//                         />
//                       )}
//                       <span>
//                         {count} {name}
//                       </span>
//                       <button
//                         className="text-red-500 hover:text-red-700 focus:outline-none"
//                         onClick={() => handleRemoveIngredient(name)}
//                       >
//                         <span className="text-gray-600 text-lg leading-none">
//                           &times;
//                         </span>
//                       </button>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           )}
//         </div>
//       </article>
//     </section>
//   );
// };

// export default DragDropSection;
//************************************************

//* v2 with proper pagination  ***********************************************
// import { useEffect, useState } from "react";
// import { useDrag, useDrop } from "react-dnd";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Info,
//   ChefHat,
//   Utensils,
//   X,
//   ChevronUp,
//   ChevronDown,
// } from "lucide-react";

// import { fetchIngredientsMDB } from "../apis/foodApis";
// import Pagination from "./Pagination";

// import PotImg from "../assets/pot.svg";
// import PlateImg from "../assets/plate.svg";
// import MixerImg from "../assets/mixer.svg";

// const IngredientModal = ({ ingredient, isOpen, onClose }) => {
//   const [isExpanded, setIsExpanded] = useState(false);
//   const maxLength = 150;
//   const shouldTruncate = ingredient?.description?.length > maxLength;

//   useEffect(() => {
//     if (isOpen) {
//       setIsExpanded(false);
//     }
//   }, [ingredient?.id, isOpen]);

//   const toggleExpand = () => setIsExpanded(!isExpanded);

//   const getTruncatedText = () => {
//     if (!shouldTruncate || isExpanded) {
//       return ingredient?.description;
//     }
//     return `${ingredient?.description?.slice(0, maxLength)}...`;
//   };

//   return (
//     <AnimatePresence>
//       {isOpen && (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           className="fixed inset-0 bg-black/10 backdrop-blur-sm flex items-center justify-center z-50"
//         >
//           <motion.div
//             initial={{ scale: 0.8 }}
//             animate={{ scale: 1 }}
//             exit={{ scale: 0.8 }}
//             transition={{ duration: 0.3 }}
//             className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full relative"
//             style={{ maxHeight: "90vh" }}
//           >
//             <button
//               onClick={onClose}
//               className="absolute top-3 right-3 text-gray-600 hover:text-gray-900"
//             >
//               <X className="w-6 h-6" />
//             </button>

//             <div className="flex flex-col items-center text-center h-full">
//               <div className="w-72 h-72 mb-4 overflow-hidden rounded-lg flex-shrink-0">
//                 <img
//                   src={ingredient?.imageurl}
//                   alt={ingredient?.name}
//                   className="w-full h-full object-cover"
//                 />
//               </div>

//               <h3 className="text-2xl font-semibold text-gray-800 mb-2 flex-shrink-0">
//                 {ingredient?.name}
//               </h3>

//               <div
//                 className="w-full overflow-y-auto flex-grow"
//                 style={{ maxHeight: "200px" }}
//               >
//                 <div className="pr-4">
//                   <p className="text-gray-600 text-base whitespace-pre-wrap">
//                     {getTruncatedText()}
//                   </p>

//                   {shouldTruncate && (
//                     <button
//                       onClick={toggleExpand}
//                       className="flex items-center justify-center gap-1 mt-2 text-sm text-red-400 hover:text-red-600 transition-colors duration-200 w-full"
//                     >
//                       <span>{isExpanded ? "Show Less" : "Show More"}</span>
//                       {isExpanded ? (
//                         <ChevronUp className="w-4 h-4" />
//                       ) : (
//                         <ChevronDown className="w-4 h-4" />
//                       )}
//                     </button>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </motion.div>
//         </motion.div>
//       )}
//     </AnimatePresence>
//   );
// };

// const IngredientCard = ({ ingredient, index, onInfoClick }) => {
//   const [{ isDragging }, drag] = useDrag(() => ({
//     type: "ingredient",
//     item: {
//       name: ingredient.name,
//       id: ingredient.id,
//       imageurl: ingredient.imageurl,
//     },
//     collect: (monitor) => ({
//       isDragging: monitor.isDragging(),
//     }),
//   }));

//   return (
//     <motion.div
//       ref={drag}
//       whileHover={{ scale: 1.05, y: -5 }}
//       whileTap={{ scale: 0.95 }}
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.3, delay: index * 0.05 }}
//       className={`group relative flex flex-col w-1/5 bg-white/90 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 cursor-grab active:cursor-grabbing ${
//         isDragging ? "opacity-50" : "opacity-100"
//       }`}
//     >
//       <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

//       <button
//         onClick={() => onInfoClick(ingredient)}
//         className="absolute top-2 right-1 p-1.5 rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-black/70 z-10"
//       >
//         <Info className="w-4 h-4 text-white" />
//       </button>

//       <div className="w-full aspect-square">
//         <img
//           src={ingredient.imageurl}
//           className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
//           alt={ingredient.name}
//         />
//       </div>

//       <div className="px-3 py-2 bg-white/95">
//         <h3 className="font-medium text-slate-800 truncate">
//           {ingredient.name}
//         </h3>
//       </div>
//     </motion.div>
//   );
// };

// const DragDropSection = () => {
//   const [animationStep, setAnimationStep] = useState("idle");
//   const [droppedIngredients, setDroppedIngredients] = useState([]);

//   const [ingredients, setIngredients] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const itemsPerPage = 12;

//   const [selectedIngredient, setSelectedIngredient] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const handleInfoClick = (ingredient) => {
//     setSelectedIngredient(ingredient);
//     setIsModalOpen(true);
//   };

//   const handleModalClose = () => setIsModalOpen(false);

//   const [{ isOver }, drop] = useDrop(() => ({
//     accept: "ingredient",
//     drop: (item) => {
//       setDroppedIngredients((prev) => [...prev, item]);
//       setAnimationStep("cooking");
//     },
//     collect: (monitor) => ({
//       isOver: monitor.isOver(),
//     }),
//   }));

//   const getAggregatedIngredients = () => {
//     const ingredientCounts = {};
//     droppedIngredients.forEach((ingredient) => {
//       ingredientCounts[ingredient.name] =
//         (ingredientCounts[ingredient.name] || 0) + 1;
//     });
//     return Object.entries(ingredientCounts);
//   };

//   const handleRemoveIngredient = (ingredientName) => {
//     setDroppedIngredients((prev) => {
//       const index = prev.findIndex(
//         (ingredient) => ingredient.name === ingredientName
//       );
//       if (index !== -1) {
//         const updatedIngredients = [...prev];
//         updatedIngredients.splice(index, 1);
//         return updatedIngredients;
//       }
//       return prev;
//     });
//   };

//   const handlePageChange = (page) => setCurrentPage(page);

//   useEffect(() => {
//     const fetchIngredients = async () => {
//       try {
//         setLoading(true);
//         const { data, pagination } = await fetchIngredientsMDB(
//           currentPage,
//           itemsPerPage
//         );
//         setIngredients(data);
//         setTotalPages(pagination.total_pages);
//       } catch (error) {
//         console.error("Error fetching ingredients:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchIngredients();
//   }, [currentPage]);

//   return (
//     <section className="w-full flex flex-col md:flex-row gap-8 items-start px-4 md:px-8">
//       <motion.article
//         initial={{ opacity: 0, x: -20 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.5 }}
//         className="w-full md:w-1/2"
//       >
//         <div className="bg-gradient-to-br from-amber-50 via-white to-amber-50 shadow-lg border border-yellow-100/50 p-4 rounded-xl">
//           <div className="flex items-center justify-center gap-2 mb-6">
//             <Utensils className="w-6 h-6 text-red-400" />
//             <h2 className="text-xl font-bold text-gray-800">
//               Available Ingredients
//             </h2>
//           </div>
//           <div className="flex flex-wrap items-center justify-center gap-8 py-4">
//             {loading ? (
//               <p>Loading ingredients...</p>
//             ) : (
//               ingredients.map((ingredient, index) => (
//                 <IngredientCard
//                   key={ingredient.id}
//                   index={index}
//                   ingredient={ingredient}
//                   onInfoClick={handleInfoClick}
//                 />
//               ))
//             )}
//           </div>

//           <Pagination
//             currentPage={currentPage}
//             totalPages={totalPages}
//             onPageChange={handlePageChange}
//           />
//         </div>
//       </motion.article>

//       <motion.article
//         initial={{ opacity: 0, x: 20 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.5 }}
//         className="w-full md:w-1/2"
//       >
//         <div
//           ref={drop}
//           className={`flex flex-col items-center bg-gradient-to-br from-white/90 to-yellow-50/90 backdrop-blur-md p-4 rounded-xl border transition-all duration-500 ${
//             isOver ? "border-yellow-300 scale-[1.02]" : "border-yellow-200"
//           }`}
//         >
//           <div className="flex items-center gap-2 mb-6">
//             <ChefHat className="w-6 h-6 text-red-400" />
//             <h2 className="text-xl font-bold text-gray-800">
//               Recipe Generator
//             </h2>
//           </div>

//           <motion.div
//             className="flex flex-col items-center gap-4"
//             animate={isOver ? { scale: 1.1 } : { scale: 1 }}
//             transition={{ duration: 0.3 }}
//           >
//             <div className="w-48 h-48 flex items-center justify-center bg-gradient-to-br from-orange-100/50 to-yellow-100/50 rounded-full shadow-inner">
//               {animationStep === "idle" && (
//                 <img className="w-40 h-40" src={PotImg} alt="Pot" />
//               )}
//               {animationStep === "shaking" && (
//                 <img
//                   className="w-40 h-40 inner-animate-shake"
//                   src={PotImg}
//                   alt="Pot"
//                 />
//               )}
//               {animationStep === "cooking" && (
//                 <img
//                   className="w-40 h-40 inner-animate-shake"
//                   src={MixerImg}
//                   alt="Mixer"
//                 />
//               )}
//               {animationStep === "done" && (
//                 <img className="w-40 h-40" src={PlateImg} alt="Plate" />
//               )}
//             </div>
//             <p className="text-lg font-medium text-gray-700">
//               {isOver
//                 ? "Adding ingredient..."
//                 : animationStep === "cooking"
//                 ? "Mixing ingredients..."
//                 : animationStep === "done"
//                 ? "Dish is ready!"
//                 : "Drop ingredients here to generate recipes"}
//             </p>
//           </motion.div>

//           {droppedIngredients.length > 0 && (
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               className="w-full mt-8"
//             >
//               <div className="flex items-center gap-2 mb-3">
//                 <h4 className="text-md font-semibold text-gray-700">
//                   Current Recipe:
//                 </h4>
//                 <span className="text-sm text-gray-500">
//                   ({droppedIngredients.length} items)
//                 </span>
//               </div>
//               <div className="flex flex-wrap gap-2 justify-start max-h-32 overflow-y-auto  w-full scrollbar-thin">
//                 {getAggregatedIngredients().map(([name, count], index) => {
//                   const ingredient = droppedIngredients.find(
//                     (item) => item.name === name
//                   );
//                   return (
//                     <motion.div
//                       key={index}
//                       initial={{ opacity: 0, scale: 0.8 }}
//                       animate={{ opacity: 1, scale: 1 }}
//                       className="inline-flex items-center px-3 py-1.5 rounded-full bg-white text-orange-800 border border-slate-200 text-sm font-medium gap-2"
//                     >
//                       {ingredient?.imageurl && (
//                         <img
//                           src={ingredient.imageurl}
//                           alt={name}
//                           className="w-7 h-7 rounded-full object-cover"
//                         />
//                       )}
//                       <span>
//                         {count} {name}
//                       </span>
//                       <button
//                         className="hover:bg-orange-200 rounded-full p-1 transition-colors duration-200"
//                         onClick={() => handleRemoveIngredient(name)}
//                       >
//                         <span className="text-orange-700 text-lg leading-none">
//                           &times;
//                         </span>
//                       </button>
//                     </motion.div>
//                   );
//                 })}
//               </div>
//             </motion.div>
//           )}
//         </div>
//       </motion.article>

//       <IngredientModal
//         ingredient={selectedIngredient}
//         isOpen={isModalOpen}
//         onClose={handleModalClose}
//       />
//     </section>
//   );
// };

// export default DragDropSection;
//************************************************

//* v3 with component structure ***********************************************
// import { useEffect, useState } from "react";
// import { useDrop } from "react-dnd";
// import { motion } from "framer-motion";
// import { ChefHat, Utensils } from "lucide-react";

// import { fetchIngredientsMDB } from "../apis/foodApis";
// import Pagination from "./Pagination";
// import IngredientTypeSelector from "./TypeSelector";
// import Search from "./Search";

// import PotImg from "../assets/pot.svg";
// import PlateImg from "../assets/plate.svg";
// import MixerImg from "../assets/mixer.svg";

// import { IngredientCard, IngredientModal } from "./Ingredient";

// const DragDropSection = () => {
//   const [animationStep, setAnimationStep] = useState("idle");
//   const [droppedIngredients, setDroppedIngredients] = useState([]);

//   const [ingredients, setIngredients] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const itemsPerPage = 12;

//   const [selectedIngredient, setSelectedIngredient] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const [searchQuery, setSearchQuery] = useState("");
//   const [selectedType, setSelectedType] = useState();

//   const handleInfoClick = (ingredient) => {
//     setSelectedIngredient(ingredient);
//     setIsModalOpen(true);
//   };

//   const handleModalClose = () => setIsModalOpen(false);

//   const [{ isOver }, drop] = useDrop(() => ({
//     accept: "ingredient",
//     drop: (item) => {
//       setDroppedIngredients((prev) => [...prev, item]);
//       setAnimationStep("cooking");
//     },
//     collect: (monitor) => ({
//       isOver: monitor.isOver(),
//     }),
//   }));

//   const getAggregatedIngredients = () => {
//     const ingredientCounts = {};
//     droppedIngredients.forEach((ingredient) => {
//       ingredientCounts[ingredient.name] =
//         (ingredientCounts[ingredient.name] || 0) + 1;
//     });
//     return Object.entries(ingredientCounts);
//   };

//   const handleRemoveIngredient = (ingredientName) => {
//     setDroppedIngredients((prev) => {
//       const index = prev.findIndex(
//         (ingredient) => ingredient.name === ingredientName
//       );
//       if (index !== -1) {
//         const updatedIngredients = [...prev];
//         updatedIngredients.splice(index, 1);
//         return updatedIngredients;
//       }
//       return prev;
//     });
//   };

//   const handlePageChange = (page) => setCurrentPage(page);

//   const handleSearch = (query) => {
//     setSearchQuery(query);
//     setCurrentPage(1);
//   };

//   const handleClearSearch = () => {
//     setSearchQuery("");
//     setCurrentPage(1);
//   };

//   useEffect(() => {
//     const fetchIngredients = async () => {
//       try {
//         setLoading(true);
//         const { data, pagination } = await fetchIngredientsMDB(
//           currentPage,
//           itemsPerPage,
//           searchQuery,
//           selectedType !== "All" ? [selectedType] : []
//         );
//         setIngredients(data);
//         setTotalPages(pagination.total_pages);
//       } catch (error) {
//         console.error("Error fetching ingredients:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchIngredients();
//   }, [currentPage, selectedType, searchQuery]);

//   return (
//     <section className="w-full flex flex-col md:flex-row gap-8 items-start px-4 md:px-8">
//       <motion.article
//         initial={{ opacity: 0, x: -20 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.5 }}
//         className="w-full md:w-1/2"
//       >
//         <div className="flex items-center gap-4 mb-4 w-full">
//           <span className="w-3/4">
//             <Search onSearch={handleSearch} onClear={handleClearSearch} />
//           </span>
//           <span className="w-1/4">
//             <IngredientTypeSelector onTypeSelect={setSelectedType} />
//           </span>
//         </div>

//         <div className="bg-gradient-to-br from-amber-50 via-white to-amber-50 shadow-lg border border-yellow-100/50 p-4 rounded-xl">
//           <div className="flex items-center justify-center gap-2 mb-6">
//             <Utensils className="w-6 h-6 text-red-400" />
//             <h2 className="text-xl font-bold text-gray-800">
//               Available Ingredients
//             </h2>
//           </div>
//           <div className="flex flex-wrap items-center justify-center gap-8 py-4">
//             {loading ? (
//               <p>Loading ingredients...</p>
//             ) : (
//               ingredients.map((ingredient, index) => (
//                 <IngredientCard
//                   key={ingredient.id}
//                   index={index}
//                   ingredient={ingredient}
//                   onInfoClick={handleInfoClick}
//                 />
//               ))
//             )}
//           </div>

//           <Pagination
//             currentPage={currentPage}
//             totalPages={totalPages}
//             onPageChange={handlePageChange}
//           />
//         </div>
//       </motion.article>

//       <motion.article
//         initial={{ opacity: 0, x: 20 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.5 }}
//         className="w-full md:w-1/2"
//       >
//         <div
//           ref={drop}
//           className={`flex flex-col items-center bg-gradient-to-br from-white/90 to-yellow-50/90 backdrop-blur-md p-4 rounded-xl border transition-all duration-500 ${
//             isOver ? "border-yellow-300 scale-[1.02]" : "border-yellow-200"
//           }`}
//         >
//           <div className="flex items-center gap-2 mb-6">
//             <ChefHat className="w-6 h-6 text-red-400" />
//             <h2 className="text-xl font-bold text-gray-800">
//               Recipe Generator
//             </h2>
//           </div>

//           <motion.div
//             className="flex flex-col items-center gap-4"
//             animate={isOver ? { scale: 1.1 } : { scale: 1 }}
//             transition={{ duration: 0.3 }}
//           >
//             <div className="w-48 h-48 flex items-center justify-center bg-gradient-to-br from-orange-100/50 to-yellow-100/50 rounded-full shadow-inner">
//               {animationStep === "idle" && (
//                 <img className="w-40 h-40" src={PotImg} alt="Pot" />
//               )}
//               {animationStep === "shaking" && (
//                 <img
//                   className="w-40 h-40 inner-animate-shake"
//                   src={PotImg}
//                   alt="Pot"
//                 />
//               )}
//               {animationStep === "cooking" && (
//                 <img
//                   className="w-40 h-40 inner-animate-shake"
//                   src={MixerImg}
//                   alt="Mixer"
//                 />
//               )}
//               {animationStep === "done" && (
//                 <img className="w-40 h-40" src={PlateImg} alt="Plate" />
//               )}
//             </div>
//             <p className="text-lg font-medium text-gray-700">
//               {isOver
//                 ? "Adding ingredient..."
//                 : animationStep === "cooking"
//                 ? "Mixing ingredients..."
//                 : animationStep === "done"
//                 ? "Dish is ready!"
//                 : "Drop ingredients here to generate recipes"}
//             </p>
//           </motion.div>

//           {droppedIngredients.length > 0 && (
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               className="w-full mt-8"
//             >
//               <div className="flex items-center gap-2 mb-3">
//                 <h4 className="text-md font-semibold text-gray-700">
//                   Current Recipe:
//                 </h4>
//                 <span className="text-sm text-gray-500">
//                   ({droppedIngredients.length} items)
//                 </span>
//               </div>
//               <div className="flex flex-wrap gap-2 justify-start max-h-32 overflow-y-auto  w-full scrollbar-thin">
//                 {getAggregatedIngredients().map(([name, count], index) => {
//                   const ingredient = droppedIngredients.find(
//                     (item) => item.name === name
//                   );
//                   return (
//                     <motion.div
//                       key={index}
//                       initial={{ opacity: 0, scale: 0.8 }}
//                       animate={{ opacity: 1, scale: 1 }}
//                       className="inline-flex items-center px-3 py-1.5 rounded-full bg-white text-orange-800 border border-slate-200 text-sm font-medium gap-2"
//                     >
//                       {ingredient?.imageurl && (
//                         <img
//                           src={ingredient.imageurl}
//                           alt={name}
//                           className="w-7 h-7 rounded-full object-cover"
//                         />
//                       )}
//                       <span>
//                         {count} {name}
//                       </span>
//                       <button
//                         className="hover:bg-orange-200 rounded-full p-1 transition-colors duration-200"
//                         onClick={() => handleRemoveIngredient(name)}
//                       >
//                         <span className="text-orange-700 text-lg leading-none">
//                           &times;
//                         </span>
//                       </button>
//                     </motion.div>
//                   );
//                 })}
//               </div>
//             </motion.div>
//           )}
//         </div>
//       </motion.article>

//       <IngredientModal
//         ingredient={selectedIngredient}
//         isOpen={isModalOpen}
//         onClose={handleModalClose}
//       />
//     </section>
//   );
// };

// export default DragDropSection;
//************************************************

//* v4 ***********************************************
// import { useEffect, useState } from "react";
// import { useDrop } from "react-dnd";
// import { motion } from "framer-motion";
// import {
//   ChefHat,
//   Utensils,
//   Sparkles,
//   SquareArrowOutUpRight,
// } from "lucide-react";

// import {
//   fetchIngredientsMDB,
//   fetchRecipesByIngredients,
//   fetchRecipeDetailsById,
// } from "../apis/foodApis";
// import Pagination from "./Pagination";
// import IngredientTypeSelector from "./TypeSelector";
// import Search from "./Search";
// import PotImg from "../assets/pot.svg";
// import PlateImg from "../assets/plate.svg";
// import MixerImg from "../assets/mixer.svg";

// import { IngredientCard, IngredientModal } from "./Ingredient";
// import RecipeDetailsModal from "./RecipeDetailsModal";

// //* vertical cards list
// const RecipeList = ({ recipes, loading }) => {
//   const [selectedRecipe, setSelectedRecipe] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   if (loading) {
//     return (
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//         {Array.from({ length: 6 }).map((_, idx) => (
//           <div
//             key={idx}
//             className="bg-white rounded-2xl shadow-lg animate-pulse p-5 h-72 flex flex-col justify-between"
//           >
//             <div className="bg-gray-200 h-40 rounded-xl mb-4"></div>
//             <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
//             <div className="h-3 bg-gray-200 rounded w-1/2"></div>
//           </div>
//         ))}
//       </div>
//     );
//   }

//   const handleRecipeClick = async (id) => {
//     try {
//       const recipeDetails = await fetchRecipeDetailsById(id);
//       setSelectedRecipe(recipeDetails);
//       setIsModalOpen(true);
//     } catch (error) {
//       console.error("Failed to fetch recipe details:", error);
//     }
//   };

//   return (
//     <>
//       <div className="w-full mt-8">
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//           {recipes?.map((recipe) => (
//             <div
//               key={recipe.id}
//               className="bg-white rounded-2xl shadow-lg overflow-hidden transition-transform hover:scale-105 hover:shadow-2xl flex flex-col"
//             >
//               <div className="relative group">
//                 <img
//                   src={recipe.image}
//                   alt={recipe.title}
//                   className="w-full aspect-video object-cover group-hover:opacity-80 transition duration-300"
//                 />
//               </div>
//               <div className="p-5 flex flex-col flex-grow">
//                 <h3 className="text-lg font-semibold text-gray-800 leading-snug mb-2">
//                   {recipe.title}
//                 </h3>
//                 <p className="text-sm text-gray-500 flex-grow mb-4">
//                   A delicious recipe made using your selected ingredients.
//                   Perfect for any occasion!
//                 </p>
//                 <span className="flex justify-end">
//                   <button
//                     onClick={() => handleRecipeClick(recipe.id)}
//                     className="w-10 h-10 mt-auto bg-red-400 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-all duration-300"
//                   >
//                     <SquareArrowOutUpRight size={20} />
//                   </button>
//                 </span>
//               </div>
//             </div>
//           ))}

//           {isModalOpen && (
//             <RecipeDetailsModal
//               recipe={selectedRecipe}
//               onClose={() => setIsModalOpen(false)}
//             />
//           )}
//         </div>
//       </div>
//     </>
//   );
// };

// const DragDropSection = () => {
//   const [animationStep, setAnimationStep] = useState("idle");
//   const [droppedIngredients, setDroppedIngredients] = useState([]);

//   const [ingredients, setIngredients] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const itemsPerPage = 12;

//   const [selectedIngredient, setSelectedIngredient] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const [searchQuery, setSearchQuery] = useState("");
//   const [selectedType, setSelectedType] = useState();

//   const [recipes, setRecipes] = useState([]);
//   const [loadingRecipes, setLoadingRecipes] = useState(false);

//   const handleInfoClick = (ingredient) => {
//     setSelectedIngredient(ingredient);
//     setIsModalOpen(true);
//   };

//   const handleModalClose = () => setIsModalOpen(false);

//   const [{ isOver }, drop] = useDrop(() => ({
//     accept: "ingredient",
//     drop: (item) => {
//       setDroppedIngredients((prev) => [...prev, item]);
//       setAnimationStep("cooking");
//     },
//     collect: (monitor) => ({
//       isOver: monitor.isOver(),
//     }),
//   }));

//   const getAggregatedIngredients = () => {
//     const ingredientCounts = {};
//     droppedIngredients.forEach((ingredient) => {
//       ingredientCounts[ingredient.name] =
//         (ingredientCounts[ingredient.name] || 0) + 1;
//     });
//     return Object.entries(ingredientCounts);
//   };

//   const handleRemoveIngredient = (ingredientName) => {
//     setDroppedIngredients((prev) => {
//       const index = prev.findIndex(
//         (ingredient) => ingredient.name === ingredientName
//       );
//       if (index !== -1) {
//         const updatedIngredients = [...prev];
//         updatedIngredients.splice(index, 1);
//         return updatedIngredients;
//       }
//       return prev;
//     });
//   };

//   const handlePageChange = (page) => setCurrentPage(page);

//   const handleSearch = (query) => {
//     setSearchQuery(query);
//     setCurrentPage(1);
//   };

//   const handleClearSearch = () => {
//     setSearchQuery("");
//     setCurrentPage(1);
//   };

//   const handleGenerateRecipe = async () => {
//     if (droppedIngredients.length === 0) return;
//     setLoadingRecipes(true);
//     try {
//       const ingredientNames = droppedIngredients
//         .map((ingredient) => ingredient.name)
//         .join(",");
//       const result = await fetchRecipesByIngredients(ingredientNames);
//       if (result.success) {
//         setRecipes(result.recipes);
//         setAnimationStep("done");
//       }
//       console.log("Recipes fetched:", result);
//     } catch (error) {
//       console.error("Error generating recipes:", error);
//     } finally {
//       setLoadingRecipes(false);
//     }
//   };

//   useEffect(() => {
//     const fetchIngredients = async () => {
//       try {
//         setLoading(true);
//         const { data, pagination } = await fetchIngredientsMDB(
//           currentPage,
//           itemsPerPage,
//           searchQuery,
//           selectedType !== "All" ? [selectedType] : []
//         );
//         setIngredients(data);
//         setTotalPages(pagination.total_pages);
//       } catch (error) {
//         console.error("Error fetching ingredients:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchIngredients();
//   }, [currentPage, selectedType, searchQuery]);

//   return (
//     <section className="w-full flex flex-col md:flex-row gap-8 items-start px-4 md:px-8">
//       <motion.article
//         initial={{ opacity: 0, x: -20 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.5 }}
//         className="w-full md:w-1/2"
//       >
//         <div className="flex items-center gap-4 mb-4 w-full">
//           <span className="w-3/4">
//             <Search onSearch={handleSearch} onClear={handleClearSearch} />
//           </span>
//           <span className="w-1/4">
//             <IngredientTypeSelector onTypeSelect={setSelectedType} />
//           </span>
//         </div>

//         <div className="bg-gradient-to-br from-amber-50 via-white to-amber-50 shadow-lg border border-yellow-100/50 p-4 rounded-xl">
//           <div className="flex items-center justify-center gap-2 mb-6">
//             <Utensils className="w-6 h-6 text-red-400" />
//             <h2 className="text-xl font-bold text-gray-800">
//               Available Ingredients
//             </h2>
//           </div>
//           <div className="flex flex-wrap items-center justify-center gap-8 py-4">
//             {loading ? (
//               <p>Loading ingredients...</p>
//             ) : (
//               ingredients.map((ingredient, index) => (
//                 <IngredientCard
//                   key={ingredient.id}
//                   index={index}
//                   ingredient={ingredient}
//                   onInfoClick={handleInfoClick}
//                 />
//               ))
//             )}
//           </div>

//           <Pagination
//             currentPage={currentPage}
//             totalPages={totalPages}
//             onPageChange={handlePageChange}
//           />
//         </div>
//       </motion.article>

//       <motion.article
//         initial={{ opacity: 0, x: 20 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.5 }}
//         className="w-full md:w-1/2"
//       >
//         <div
//           ref={drop}
//           className={`flex flex-col items-center bg-gradient-to-br from-white/90 to-yellow-50/90 backdrop-blur-md p-4 rounded-xl border transition-all duration-500 ${
//             isOver ? "border-yellow-300 scale-[1.02]" : "border-yellow-200"
//           }`}
//         >
//           <div className="flex items-center gap-2 mb-6">
//             <ChefHat className="w-6 h-6 text-red-400" />
//             <h2 className="text-xl font-bold text-gray-800">
//               Recipe Generator
//             </h2>
//           </div>

//           <motion.div
//             className="flex flex-col items-center gap-4"
//             animate={isOver ? { scale: 1.1 } : { scale: 1 }}
//             transition={{ duration: 0.3 }}
//           >
//             <div className="w-48 h-48 flex items-center justify-center bg-gradient-to-br from-orange-100/50 to-yellow-100/50 rounded-full shadow-inner">
//               {animationStep === "idle" && (
//                 <img className="w-40 h-40" src={PotImg} alt="Pot" />
//               )}
//               {animationStep === "shaking" && (
//                 <img
//                   className="w-40 h-40 inner-animate-shake"
//                   src={PotImg}
//                   alt="Pot"
//                 />
//               )}
//               {animationStep === "cooking" && (
//                 <img
//                   className="w-40 h-40 inner-animate-shake"
//                   src={MixerImg}
//                   alt="Mixer"
//                 />
//               )}
//               {animationStep === "done" && (
//                 <img className="w-40 h-40" src={PlateImg} alt="Plate" />
//               )}
//             </div>
//             <p className="text-lg font-medium text-gray-700">
//               {isOver
//                 ? "Adding ingredient..."
//                 : animationStep === "cooking"
//                 ? "Mixing ingredients..."
//                 : animationStep === "done"
//                 ? "Dish is ready!"
//                 : "Drop ingredients here to generate recipes"}
//             </p>
//           </motion.div>

//           {droppedIngredients.length > 0 && (
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               className="w-full mt-8"
//             >
//               <div className="flex items-center gap-2 mb-3">
//                 <h4 className="text-md font-semibold text-gray-700">
//                   Current Recipe:
//                 </h4>
//                 <span className="text-sm text-gray-500">
//                   ({droppedIngredients.length} items)
//                 </span>
//               </div>
//               <div className="flex flex-wrap gap-2 justify-start max-h-32 overflow-y-auto w-full scrollbar-thin">
//                 {getAggregatedIngredients().map(([name, count], index) => {
//                   const ingredient = droppedIngredients.find(
//                     (item) => item.name === name
//                   );
//                   return (
//                     <motion.div
//                       key={index}
//                       initial={{ opacity: 0, scale: 0.8 }}
//                       animate={{ opacity: 1, scale: 1 }}
//                       className="inline-flex items-center px-3 py-1.5 rounded-full bg-white text-orange-800 border border-slate-200 text-sm font-medium gap-2"
//                     >
//                       {ingredient?.imageurl && (
//                         <img
//                           src={ingredient.imageurl}
//                           alt={name}
//                           className="w-7 h-7 rounded-full object-cover"
//                         />
//                       )}
//                       <span>
//                         {count} {name}
//                       </span>
//                       <button
//                         className="hover:bg-orange-200 rounded-full p-1 transition-colors duration-200"
//                         onClick={() => handleRemoveIngredient(name)}
//                       >
//                         <span className="text-orange-700 text-lg leading-none">
//                           &times;
//                         </span>
//                       </button>
//                     </motion.div>
//                   );
//                 })}
//               </div>

//               <button
//                 onClick={handleGenerateRecipe}
//                 disabled={loadingRecipes}
//                 className="mt-4 w-full bg-gradient-to-r from-orange-400 to-yellow-500 text-white py-2 rounded-xl text-lg font-semibold flex items-center justify-center gap-2 hover:from-orange-500 hover:to-yellow-600 transition-all duration-300 disabled:opacity-50"
//               >
//                 <Sparkles className="w-5 h-5" />
//                 {loadingRecipes ? "Generating..." : "Generate Recipe"}
//               </button>
//             </motion.div>
//           )}

//           <RecipeList recipes={recipes} loading={loadingRecipes} />
//         </div>
//       </motion.article>

//       <IngredientModal
//         ingredient={selectedIngredient}
//         isOpen={isModalOpen}
//         onClose={handleModalClose}
//       />
//     </section>
//   );
// };

// export default DragDropSection;
//************************************************

//* v5 ***********************************************
// import { useEffect, useState } from "react";
// import { useDrop } from "react-dnd";
// import { motion } from "framer-motion";
// import {
//   ChefHat,
//   Utensils,
//   Sparkles,
//   SquareArrowOutUpRight,
// } from "lucide-react";

// import {
//   fetchIngredientsMDB,
//   fetchRecipesByIngredients,
//   fetchRecipeDetailsById,
// } from "../apis/foodApis";
// import Pagination from "./Pagination";
// import IngredientTypeSelector from "./TypeSelector";
// import Search from "./Search";
// import PotImg from "../assets/pot.svg";
// import PlateImg from "../assets/plate.svg";
// import MixerImg from "../assets/mixer.svg";

// import { IngredientCard, IngredientModal } from "./Ingredient";
// import RecipeDetailsModal from "./RecipeDetailsModal";

// const RecipeList = ({ recipes, loading }) => {
//   const [selectedRecipe, setSelectedRecipe] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   if (loading) {
//     return (
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
//         {Array.from({ length: 6 }).map((_, idx) => (
//           <div
//             key={idx}
//             className="bg-white rounded-2xl shadow-lg animate-pulse p-5 h-72 flex flex-col justify-between"
//           >
//             <div className="bg-gray-200 h-40 rounded-xl mb-4"></div>
//             <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
//             <div className="h-3 bg-gray-200 rounded w-1/2"></div>
//           </div>
//         ))}
//       </div>
//     );
//   }

//   const handleRecipeClick = async (id) => {
//     try {
//       const recipeDetails = await fetchRecipeDetailsById(id);
//       setSelectedRecipe(recipeDetails);
//       setIsModalOpen(true);
//     } catch (error) {
//       console.error("Failed to fetch recipe details:", error);
//     }
//   };

//   return (
//     <>
//       <div className="w-full">
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {recipes?.map((recipe) => (
//             <div
//               key={recipe.id}
//               className="bg-white rounded-2xl shadow-lg overflow-hidden transition-transform hover:scale-105 hover:shadow-2xl flex flex-col h-auto"
//             >
//               <div className="relative group h-44">
//                 <img
//                   src={recipe.image}
//                   alt={recipe.title}
//                   className="w-full h-full object-cover group-hover:opacity-80 transition duration-300"
//                 />

//                 <button
//                   onClick={() => handleRecipeClick(recipe.id)}
//                   className="absolute top-2 right-2 p-2 rounded-full bg-red-400 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-red-500"
//                 >
//                   <SquareArrowOutUpRight size={18} className="text-white" />
//                 </button>
//               </div>

//               <div className="p-3 flex flex-col flex-grow justify-start">
//                 <h3 className="text-base font-semibold text-gray-800 leading-snug truncate">
//                   {recipe.title}
//                 </h3>
//               </div>
//             </div>
//           ))}

//           {isModalOpen && (
//             <RecipeDetailsModal
//               recipe={selectedRecipe}
//               onClose={() => setIsModalOpen(false)}
//             />
//           )}
//         </div>
//       </div>
//     </>
//   );
// };

// const DragDropSection = () => {
//   const [animationStep, setAnimationStep] = useState("idle");
//   const [droppedIngredients, setDroppedIngredients] = useState([]);

//   const [ingredients, setIngredients] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);

//   const itemsPerPage = 18;

//   const [selectedIngredient, setSelectedIngredient] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const [searchQuery, setSearchQuery] = useState("");
//   const [selectedType, setSelectedType] = useState();

//   const [recipes, setRecipes] = useState([]);
//   const [loadingRecipes, setLoadingRecipes] = useState(false);

//   const [hasRecipes, setHasRecipes] = useState(false);

//   const handleInfoClick = (ingredient) => {
//     setSelectedIngredient(ingredient);
//     setIsModalOpen(true);
//   };

//   const handleModalClose = () => setIsModalOpen(false);

//   const [{ isOver }, drop] = useDrop(() => ({
//     accept: "ingredient",
//     drop: (item) => {
//       setDroppedIngredients((prev) => [...prev, item]);
//       setAnimationStep("cooking");
//     },
//     collect: (monitor) => ({
//       isOver: monitor.isOver(),
//     }),
//   }));

//   const getAggregatedIngredients = () => {
//     const ingredientCounts = {};
//     droppedIngredients.forEach((ingredient) => {
//       ingredientCounts[ingredient.name] =
//         (ingredientCounts[ingredient.name] || 0) + 1;
//     });
//     return Object.entries(ingredientCounts);
//   };

//   const handleRemoveIngredient = (ingredientName) => {
//     setDroppedIngredients((prev) => {
//       const index = prev.findIndex(
//         (ingredient) => ingredient.name === ingredientName
//       );
//       if (index !== -1) {
//         const updatedIngredients = [...prev];
//         updatedIngredients.splice(index, 1);
//         return updatedIngredients;
//       }
//       return prev;
//     });
//   };

//   const handlePageChange = (page) => setCurrentPage(page);

//   const handleSearch = (query) => {
//     setSearchQuery(query);
//     setCurrentPage(1);
//   };

//   const handleClearSearch = () => {
//     setSearchQuery("");
//     setCurrentPage(1);
//   };

//   const handleGenerateRecipe = async () => {
//     if (droppedIngredients.length === 0) return;
//     setLoadingRecipes(true);
//     try {
//       const ingredientNames = droppedIngredients
//         .map((ingredient) => ingredient.name)
//         .join(",");
//       const result = await fetchRecipesByIngredients(ingredientNames);
//       if (result.success) {
//         setRecipes(result.recipes);
//         setAnimationStep("done");
//         setHasRecipes(true); // Set has recipes to true when recipes are generated
//       }
//       console.log("Recipes fetched:", result);
//     } catch (error) {
//       console.error("Error generating recipes:", error);
//     } finally {
//       setLoadingRecipes(false);
//     }
//   };

//   useEffect(() => {
//     const fetchIngredients = async () => {
//       try {
//         setLoading(true);
//         const { data, pagination } = await fetchIngredientsMDB(
//           currentPage,
//           itemsPerPage,
//           searchQuery,
//           selectedType !== "All" ? [selectedType] : []
//         );
//         setIngredients(data);
//         setTotalPages(pagination.total_pages);
//       } catch (error) {
//         console.error("Error fetching ingredients:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchIngredients();
//   }, [currentPage, selectedType, searchQuery]);

//   useEffect(() => {
//     if (recipes.length === 0) {
//       setHasRecipes(false);
//     }
//   }, [recipes]);

//   return (
//     <section className="w-full flex flex-col md:flex-row h-screen max-h-[calc(100vh-120px)] gap-8 items-start px-4 md:px-8">
//       {/* v1 */}
//       {/* <motion.article
//         initial={{ opacity: 0, x: -20 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.5 }}
//         className="w-full md:w-1/2 md:h-auto md:max-h-full"
//       >
//         <div className="flex items-center gap-4 mb-4 w-full">
//           <span className="w-3/4">
//             <Search onSearch={handleSearch} onClear={handleClearSearch} />
//           </span>
//           <span className="w-1/4">
//             <IngredientTypeSelector onTypeSelect={setSelectedType} />
//           </span>
//         </div>
//         <div className="bg-gradient-to-br from-amber-50 via-white to-amber-50 shadow-lg border border-yellow-100/50 p-4 rounded-xl h-auto">
//           <div className="flex items-center justify-center gap-2 mb-6">
//             <Utensils className="w-6 h-6 text-red-400" />
//             <h2 className="text-xl font-bold text-gray-800">
//               Available Ingredients
//             </h2>
//           </div>
//           <div className="flex flex-wrap items-center justify-center gap-8 py-4">
//             {loading ? (
//               <p>Loading ingredients...</p>
//             ) : (
//               ingredients.map((ingredient, index) => (
//                 <IngredientCard
//                   key={ingredient.id}
//                   index={index}
//                   ingredient={ingredient}
//                   onInfoClick={handleInfoClick}
//                 />
//               ))
//             )}
//           </div>

//           <Pagination
//             currentPage={currentPage}
//             totalPages={totalPages}
//             onPageChange={handlePageChange}
//           />
//         </div>
//       </motion.article> */}

//       {/* v2 */}
//       {/* <motion.article
//         initial={{ opacity: 0, x: -20 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.5 }}
//         className="w-full md:w-1/2 md:h-auto md:max-h-full"
//       >
//         <div className="flex items-center gap-4 mb-4 w-full">
//           <span className="w-3/4">
//             <Search onSearch={handleSearch} onClear={handleClearSearch} />
//           </span>
//           <span className="w-1/4">
//             <IngredientTypeSelector onTypeSelect={setSelectedType} />
//           </span>
//         </div>

//         <div className="bg-gradient-to-br from-amber-50/80 via-white/90 to-orange-50/80 backdrop-blur-sm shadow-xl rounded-xl border border-amber-100 overflow-hidden">
//           <div className="bg-gradient-to-r from-orange-400 to-amber-500 p-3 flex items-center justify-between">
//             <div className="flex items-center gap-2">
//               <div className="bg-white rounded-full p-1.5">
//                 <Utensils className="w-5 h-5 text-orange-500" />
//               </div>
//               <h2 className="text-lg font-bold text-white">
//                 Ingredient Pantry
//               </h2>
//             </div>
//             <div className="text-xs text-white/80 bg-white/20 px-2 py-0.5 rounded-full">
//               {loading ? "Loading..." : `${ingredients.length} ingredients`}
//             </div>
//           </div>

//           <div className="p-3">
//             {loading ? (
//               <div className="flex justify-center items-center h-48">
//                 <div className="animate-pulse flex space-x-4">
//                   <div className="rounded-full bg-amber-200 h-10 w-10"></div>
//                   <div className="flex-1 space-y-4 py-1">
//                     <div className="h-4 bg-amber-200 rounded w-3/4"></div>
//                     <div className="space-y-2">
//                       <div className="h-4 bg-amber-200 rounded"></div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ) : (
//               <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-8 gap-1 justify-items-center">
//                 {ingredients.map((ingredient, index) => (
//                   <IngredientCard
//                     key={ingredient.id}
//                     index={index}
//                     ingredient={ingredient}
//                     onInfoClick={handleInfoClick}
//                   />
//                 ))}
//               </div>
//             )}
//           </div>

//           <div className="bg-gradient-to-r from-amber-50 to-white p-2 border-t border-amber-100">
//             <Pagination
//               currentPage={currentPage}
//               totalPages={totalPages}
//               onPageChange={handlePageChange}
//             />
//           </div>
//         </div>
//       </motion.article> */}

//       <motion.article
//         initial={{ opacity: 0, x: -20 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.5 }}
//         className="w-full md:w-1/2 md:h-auto md:max-h-full"
//       >
//         <div className="flex items-center gap-4 mb-4 w-full">
//           <span className="w-3/4">
//             <Search onSearch={handleSearch} onClear={handleClearSearch} />
//           </span>
//           <span className="w-1/4">
//             <IngredientTypeSelector onTypeSelect={setSelectedType} />
//           </span>
//         </div>

//         <div className="bg-gradient-to-br from-amber-50/80 via-white/90 to-orange-50/80 backdrop-blur-sm shadow-xl rounded-xl border border-amber-100 overflow-hidden">
//           <div className="bg-gradient-to-r from-amber-50 via-white to-amber-50 p-2 flex items-center justify-center">
//             <div className="flex items-center gap-1">
//               <div className="bg-white rounded-full p-1.5">
//                 <Utensils className="w-5 h-5 text-red-400" />
//               </div>
//               <h2 className="text-xl font-bold text-gray-800">
//                 Ingredient Pantry
//               </h2>
//             </div>
//           </div>

//           <div className="p-4">
//             {loading ? (
//               <div className="flex justify-center items-center h-48">
//                 <div className="animate-pulse flex space-x-4">
//                   <div className="rounded-full bg-amber-200 h-10 w-10"></div>
//                   <div className="flex-1 space-y-4 py-1">
//                     <div className="h-4 bg-amber-200 rounded w-3/4"></div>
//                     <div className="space-y-2">
//                       <div className="h-4 bg-amber-200 rounded"></div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ) : (
//               <div className="grid grid-cols-6 gap-4 auto-rows-fr">
//                 {ingredients.slice(0, 18).map((ingredient, index) => (
//                   <IngredientCard
//                     key={ingredient.id}
//                     index={index}
//                     ingredient={ingredient}
//                     onInfoClick={handleInfoClick}
//                   />
//                 ))}
//               </div>
//             )}
//           </div>

//           <div className="bg-gradient-to-r from-amber-50 via-white to-amber-50 p-2 border-t border-amber-100">
//             <Pagination
//               currentPage={currentPage}
//               totalPages={totalPages}
//               onPageChange={handlePageChange}
//             />
//           </div>
//         </div>
//       </motion.article>

//       <motion.article
//         initial={{ opacity: 0, x: 20 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.5 }}
//         className="w-full md:w-1/2 md:h-full md:flex md:flex-col"
//       >
//         <div
//           ref={drop}
//           className="flex flex-col items-center bg-gradient-to-br from-white/90 to-yellow-50/90 backdrop-blur-md p-4 rounded-xl border h-full overflow-y-auto transition-all duration-500"
//           style={{
//             borderColor: isOver ? "#fcd34d" : "#fef3c7",
//             transform: isOver ? "scale(1.02)" : "scale(1)",
//           }}
//         >
//           <div className="flex items-center gap-2 mb-6">
//             <ChefHat className="w-6 h-6 text-red-400" />
//             <h2 className="text-xl font-bold text-gray-800">
//               Recipe Generator
//             </h2>
//           </div>

//           {/* Drop area for ingredients */}
//           <motion.div
//             className="flex flex-col items-center gap-4 mb-4"
//             animate={isOver ? { scale: 1.1 } : { scale: 1 }}
//             transition={{ duration: 0.3 }}
//           >
//             <div className="w-48 h-48 flex items-center justify-center bg-gradient-to-br from-orange-100/50 to-yellow-100/50 rounded-full shadow-inner">
//               {animationStep === "idle" && (
//                 <img className="w-40 h-40" src={PotImg} alt="Pot" />
//               )}
//               {animationStep === "shaking" && (
//                 <img
//                   className="w-40 h-40 inner-animate-shake"
//                   src={PotImg}
//                   alt="Pot"
//                 />
//               )}
//               {animationStep === "cooking" && (
//                 <img
//                   className="w-40 h-40 inner-animate-shake"
//                   src={MixerImg}
//                   alt="Mixer"
//                 />
//               )}
//               {animationStep === "done" && (
//                 <img className="w-40 h-40" src={PlateImg} alt="Plate" />
//               )}
//             </div>
//             <p className="text-lg font-medium text-gray-700">
//               {isOver
//                 ? "Adding ingredient..."
//                 : animationStep === "cooking"
//                 ? "Mixing ingredients..."
//                 : animationStep === "done"
//                 ? "Dish is ready!"
//                 : "Drop ingredients here to generate recipes"}
//             </p>
//           </motion.div>

//           {/* Dropped ingredients display and generate button */}
//           {droppedIngredients.length > 0 && (
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               className="w-full mt-4 mb-4"
//             >
//               <div className="flex items-center gap-2 mb-3">
//                 <h4 className="text-md font-semibold text-gray-700">
//                   Current Recipe:
//                 </h4>
//                 <span className="text-sm text-gray-500">
//                   ({droppedIngredients.length} items)
//                 </span>
//               </div>
//               <div className="flex flex-wrap gap-2 justify-start max-h-32 overflow-y-auto w-full scrollbar-thin">
//                 {getAggregatedIngredients().map(([name, count], index) => {
//                   const ingredient = droppedIngredients.find(
//                     (item) => item.name === name
//                   );
//                   return (
//                     <motion.div
//                       key={index}
//                       initial={{ opacity: 0, scale: 0.8 }}
//                       animate={{ opacity: 1, scale: 1 }}
//                       className="inline-flex items-center px-3 py-1.5 rounded-full bg-white text-orange-800 border border-slate-200 text-sm font-medium gap-2"
//                     >
//                       {ingredient?.imageurl && (
//                         <img
//                           src={ingredient.imageurl}
//                           alt={name}
//                           className="w-7 h-7 rounded-full object-cover"
//                         />
//                       )}
//                       <span>
//                         {count} {name}
//                       </span>
//                       <button
//                         className="hover:bg-orange-200 rounded-full p-1 transition-colors duration-200"
//                         onClick={() => handleRemoveIngredient(name)}
//                       >
//                         <span className="text-orange-700 text-lg leading-none">
//                           &times;
//                         </span>
//                       </button>
//                     </motion.div>
//                   );
//                 })}
//               </div>

//               <button
//                 onClick={handleGenerateRecipe}
//                 disabled={loadingRecipes}
//                 className="mt-4 w-full bg-gradient-to-r from-orange-400 to-yellow-500 text-white py-2 rounded-xl text-lg font-semibold flex items-center justify-center gap-2 hover:from-orange-500 hover:to-yellow-600 transition-all duration-300 disabled:opacity-50"
//               >
//                 <Sparkles className="w-5 h-5" />
//                 {loadingRecipes ? "Generating..." : "Generate Recipe"}
//               </button>
//             </motion.div>
//           )}

//           {/* Recipe list container */}
//           {(recipes.length > 0 || loadingRecipes) && (
//             <div className="w-full mt-4">
//               <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
//                 <Utensils className="w-5 h-5 text-red-400" />
//                 Generated Recipes
//               </h3>
//               <RecipeList recipes={recipes} loading={loadingRecipes} />
//             </div>
//           )}
//         </div>
//       </motion.article>

//       <IngredientModal
//         ingredient={selectedIngredient}
//         isOpen={isModalOpen}
//         onClose={handleModalClose}
//       />
//     </section>
//   );
// };

// export default DragDropSection;
//************************************************

//* v6 ***********************************************
// import { useEffect, useState } from "react";
// import { useDrop } from "react-dnd";
// import { motion } from "framer-motion";
// import {
//   ChefHat,
//   Utensils,
//   Sparkles,
//   SquareArrowOutUpRight,
// } from "lucide-react";

// import {
//   fetchIngredientsMDB,
//   fetchRecipesByIngredients,
//   fetchRecipeDetailsById,
// } from "../apis/foodApis";
// import Pagination from "./Pagination";
// import IngredientTypeSelector from "./TypeSelector";
// import Search from "./Search";
// import PotImg from "../assets/pot.svg";
// import PlateImg from "../assets/plate.svg";
// import MixerImg from "../assets/mixer.svg";

// import { IngredientCard, IngredientModal } from "./Ingredient";
// import RecipeDetailsModal from "./RecipeDetailsModal";

// const RecipeList = ({ recipes, loading, onRecipeClick }) => {
//   if (loading) {
//     return (
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
//         {Array.from({ length: 6 }).map((_, idx) => (
//           <div
//             key={idx}
//             className="bg-white rounded-2xl shadow-lg animate-pulse p-5 h-72 flex flex-col justify-between"
//           >
//             <div className="bg-gray-200 h-40 rounded-xl mb-4"></div>
//             <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
//             <div className="h-3 bg-gray-200 rounded w-1/2"></div>
//           </div>
//         ))}
//       </div>
//     );
//   }

//   return (
//     <div className="w-full">
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//         {recipes?.map((recipe) => (
//           <div
//             key={recipe.id}
//             className="bg-white rounded-2xl shadow-lg overflow-hidden transition-transform hover:scale-105 hover:shadow-2xl flex flex-col h-auto"
//           >
//             <div className="relative group h-44">
//               <img
//                 src={recipe.image}
//                 alt={recipe.title}
//                 className="w-full h-full object-cover group-hover:opacity-80 transition duration-300"
//               />

//               <button
//                 onClick={() => onRecipeClick(recipe.id)}
//                 className="absolute top-2 right-2 p-2 rounded-full bg-red-400 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-red-500"
//               >
//                 <SquareArrowOutUpRight size={18} className="text-white" />
//               </button>
//             </div>

//             <div className="p-3 flex flex-col flex-grow justify-start">
//               <h3 className="text-base font-semibold text-gray-800 leading-snug truncate">
//                 {recipe.title}
//               </h3>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// const DragDropSection = () => {
//   const [animationStep, setAnimationStep] = useState("idle");
//   const [droppedIngredients, setDroppedIngredients] = useState([]);

//   const [ingredients, setIngredients] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);

//   const itemsPerPage = 18;

//   const [selectedIngredient, setSelectedIngredient] = useState(null);
//   const [isIngredientModalOpen, setIsIngredientModalOpen] = useState(false);

//   const [selectedRecipe, setSelectedRecipe] = useState(null);
//   const [isRecipeModalOpen, setIsRecipeModalOpen] = useState(false);

//   const [searchQuery, setSearchQuery] = useState("");
//   const [selectedType, setSelectedType] = useState();

//   const [recipes, setRecipes] = useState([]);
//   const [loadingRecipes, setLoadingRecipes] = useState(false);

//   const [hasRecipes, setHasRecipes] = useState(false);

//   const handleInfoClick = (ingredient) => {
//     setSelectedIngredient(ingredient);
//     setIsIngredientModalOpen(true);
//   };

//   const handleIngredientModalClose = () => setIsIngredientModalOpen(false);

//   const handleRecipeClick = async (id) => {
//     try {
//       const recipeDetails = await fetchRecipeDetailsById(id);
//       setSelectedRecipe(recipeDetails);
//       setIsRecipeModalOpen(true);
//     } catch (error) {
//       console.error("Failed to fetch recipe details:", error);
//     }
//   };

//   const handleRecipeModalClose = () => setIsRecipeModalOpen(false);

//   const [{ isOver }, drop] = useDrop(() => ({
//     accept: "ingredient",
//     drop: (item) => {
//       setDroppedIngredients((prev) => [...prev, item]);
//       setAnimationStep("cooking");
//     },
//     collect: (monitor) => ({
//       isOver: monitor.isOver(),
//     }),
//   }));

//   const getAggregatedIngredients = () => {
//     const ingredientCounts = {};
//     droppedIngredients.forEach((ingredient) => {
//       ingredientCounts[ingredient.name] =
//         (ingredientCounts[ingredient.name] || 0) + 1;
//     });
//     return Object.entries(ingredientCounts);
//   };

//   const handleRemoveIngredient = (ingredientName) => {
//     setDroppedIngredients((prev) => {
//       const index = prev.findIndex(
//         (ingredient) => ingredient.name === ingredientName
//       );
//       if (index !== -1) {
//         const updatedIngredients = [...prev];
//         updatedIngredients.splice(index, 1);
//         return updatedIngredients;
//       }
//       return prev;
//     });
//   };

//   const handlePageChange = (page) => setCurrentPage(page);

//   const handleSearch = (query) => {
//     setSearchQuery(query);
//     setCurrentPage(1);
//   };

//   const handleClearSearch = () => {
//     setSearchQuery("");
//     setCurrentPage(1);
//   };

//   const handleGenerateRecipe = async () => {
//     if (droppedIngredients.length === 0) return;
//     setLoadingRecipes(true);
//     try {
//       const ingredientNames = droppedIngredients
//         .map((ingredient) => ingredient.name)
//         .join(",");
//       const result = await fetchRecipesByIngredients(ingredientNames);
//       if (result.success) {
//         setRecipes(result.recipes);
//         setAnimationStep("done");
//         setHasRecipes(true); // Set has recipes to true when recipes are generated
//       }
//       console.log("Recipes fetched:", result);
//     } catch (error) {
//       console.error("Error generating recipes:", error);
//     } finally {
//       setLoadingRecipes(false);
//     }
//   };

//   useEffect(() => {
//     const fetchIngredients = async () => {
//       try {
//         setLoading(true);
//         const { data, pagination } = await fetchIngredientsMDB(
//           currentPage,
//           itemsPerPage,
//           searchQuery,
//           selectedType !== "All" ? [selectedType] : []
//         );
//         setIngredients(data);
//         setTotalPages(pagination.total_pages);
//       } catch (error) {
//         console.error("Error fetching ingredients:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchIngredients();
//   }, [currentPage, selectedType, searchQuery]);

//   useEffect(() => {
//     if (recipes.length === 0) {
//       setHasRecipes(false);
//     }
//   }, [recipes]);

//   return (
//     <section className="w-full flex flex-col md:flex-row h-screen max-h-[calc(100vh-120px)] gap-8 items-start px-4 md:px-8">
//       <motion.article
//         initial={{ opacity: 0, x: -20 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.5 }}
//         className="w-full md:w-1/2 md:h-auto md:max-h-full"
//       >
//         <div className="flex items-center gap-4 mb-4 w-full">
//           <span className="w-3/4">
//             <Search onSearch={handleSearch} onClear={handleClearSearch} />
//           </span>
//           <span className="w-1/4">
//             <IngredientTypeSelector onTypeSelect={setSelectedType} />
//           </span>
//         </div>

//         <div className="bg-gradient-to-br from-amber-50/80 via-white/90 to-orange-50/80 backdrop-blur-sm shadow-xl rounded-xl border border-amber-100 overflow-hidden">
//           <div className="bg-gradient-to-r from-amber-50 via-white to-amber-50 p-2 flex items-center justify-center">
//             <div className="flex items-center gap-1">
//               <div className="bg-white rounded-full p-1.5">
//                 <Utensils className="w-5 h-5 text-red-400" />
//               </div>
//               <h2 className="text-xl font-bold text-gray-800">
//                 Ingredient Pantry
//               </h2>
//             </div>
//           </div>

//           <div className="p-4">
//             {loading ? (
//               <div className="flex justify-center items-center h-48">
//                 <div className="animate-pulse flex space-x-4">
//                   <div className="rounded-full bg-amber-200 h-10 w-10"></div>
//                   <div className="flex-1 space-y-4 py-1">
//                     <div className="h-4 bg-amber-200 rounded w-3/4"></div>
//                     <div className="space-y-2">
//                       <div className="h-4 bg-amber-200 rounded"></div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ) : (
//               <div className="grid grid-cols-6 gap-4 auto-rows-fr">
//                 {ingredients.slice(0, 18).map((ingredient, index) => (
//                   <IngredientCard
//                     key={ingredient.id}
//                     index={index}
//                     ingredient={ingredient}
//                     onInfoClick={handleInfoClick}
//                   />
//                 ))}
//               </div>
//             )}
//           </div>

//           <div className="bg-gradient-to-r from-amber-50 via-white to-amber-50 p-2 border-t border-amber-100">
//             <Pagination
//               currentPage={currentPage}
//               totalPages={totalPages}
//               onPageChange={handlePageChange}
//             />
//           </div>
//         </div>
//       </motion.article>

//       <motion.article
//         initial={{ opacity: 0, x: 20 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.5 }}
//         className="w-full md:w-1/2 md:h-full md:flex md:flex-col"
//       >
//         <div
//           ref={drop}
//           className="flex flex-col items-center bg-gradient-to-br from-white/90 to-yellow-50/90 backdrop-blur-md p-4 rounded-xl border h-full overflow-y-auto transition-all duration-500"
//           style={{
//             borderColor: isOver ? "#fcd34d" : "#fef3c7",
//             transform: isOver ? "scale(1.02)" : "scale(1)",
//           }}
//         >
//           <div className="flex items-center gap-2 mb-6">
//             <ChefHat className="w-6 h-6 text-red-400" />
//             <h2 className="text-xl font-bold text-gray-800">
//               Recipe Generator
//             </h2>
//           </div>

//           {/* Drop area for ingredients */}
//           <motion.div
//             className="flex flex-col items-center gap-4 mb-4"
//             animate={isOver ? { scale: 1.1 } : { scale: 1 }}
//             transition={{ duration: 0.3 }}
//           >
//             <div className="w-48 h-48 flex items-center justify-center bg-gradient-to-br from-orange-100/50 to-yellow-100/50 rounded-full shadow-inner">
//               {animationStep === "idle" && (
//                 <img className="w-40 h-40" src={PotImg} alt="Pot" />
//               )}
//               {animationStep === "shaking" && (
//                 <img
//                   className="w-40 h-40 inner-animate-shake"
//                   src={PotImg}
//                   alt="Pot"
//                 />
//               )}
//               {animationStep === "cooking" && (
//                 <img
//                   className="w-40 h-40 inner-animate-shake"
//                   src={MixerImg}
//                   alt="Mixer"
//                 />
//               )}
//               {animationStep === "done" && (
//                 <img className="w-40 h-40" src={PlateImg} alt="Plate" />
//               )}
//             </div>
//             <p className="text-lg font-medium text-gray-700">
//               {isOver
//                 ? "Adding ingredient..."
//                 : animationStep === "cooking"
//                 ? "Mixing ingredients..."
//                 : animationStep === "done"
//                 ? "Dish is ready!"
//                 : "Drop ingredients here to generate recipes"}
//             </p>
//           </motion.div>

//           {/* Dropped ingredients display and generate button */}
//           {droppedIngredients.length > 0 && (
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               className="w-full mt-4 mb-4"
//             >
//               <div className="flex items-center gap-2 mb-3">
//                 <h4 className="text-md font-semibold text-gray-700">
//                   Current Recipe:
//                 </h4>
//                 <span className="text-sm text-gray-500">
//                   ({droppedIngredients.length} items)
//                 </span>
//               </div>
//               <div className="flex flex-wrap gap-2 justify-start max-h-32 overflow-y-auto w-full scrollbar-thin">
//                 {getAggregatedIngredients().map(([name, count], index) => {
//                   const ingredient = droppedIngredients.find(
//                     (item) => item.name === name
//                   );
//                   return (
//                     <motion.div
//                       key={index}
//                       initial={{ opacity: 0, scale: 0.8 }}
//                       animate={{ opacity: 1, scale: 1 }}
//                       className="inline-flex items-center px-3 py-1.5 rounded-full bg-white text-orange-800 border border-slate-200 text-sm font-medium gap-2"
//                     >
//                       {ingredient?.imageurl && (
//                         <img
//                           src={ingredient.imageurl}
//                           alt={name}
//                           className="w-7 h-7 rounded-full object-cover"
//                         />
//                       )}
//                       <span>
//                         {count} {name}
//                       </span>
//                       <button
//                         className="hover:bg-orange-200 rounded-full p-1 transition-colors duration-200"
//                         onClick={() => handleRemoveIngredient(name)}
//                       >
//                         <span className="text-orange-700 text-lg leading-none">
//                           &times;
//                         </span>
//                       </button>
//                     </motion.div>
//                   );
//                 })}
//               </div>

//               <button
//                 onClick={handleGenerateRecipe}
//                 disabled={loadingRecipes}
//                 className="mt-4 w-full bg-gradient-to-r from-orange-400 to-yellow-500 text-white py-2 rounded-xl text-lg font-semibold flex items-center justify-center gap-2 hover:from-orange-500 hover:to-yellow-600 transition-all duration-300 disabled:opacity-50"
//               >
//                 <Sparkles className="w-5 h-5" />
//                 {loadingRecipes ? "Generating..." : "Generate Recipe"}
//               </button>
//             </motion.div>
//           )}

//           {/* Recipe list container */}
//           {(recipes.length > 0 || loadingRecipes) && (
//             <div className="w-full mt-4">
//               <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
//                 <Utensils className="w-5 h-5 text-red-400" />
//                 Generated Recipes
//               </h3>
//               <RecipeList
//                 recipes={recipes}
//                 loading={loadingRecipes}
//                 onRecipeClick={handleRecipeClick}
//               />
//             </div>
//           )}
//         </div>
//       </motion.article>

//       {/* Modals - placed outside the confined areas to make them overlay the entire UI */}
//       <IngredientModal
//         ingredient={selectedIngredient}
//         isOpen={isIngredientModalOpen}
//         onClose={handleIngredientModalClose}
//       />

//       {isRecipeModalOpen && (
//         <RecipeDetailsModal
//           recipe={selectedRecipe}
//           onClose={handleRecipeModalClose}
//         />
//       )}
//     </section>
//   );
// };

// export default DragDropSection;
//************************************************

//* v7 *******************************************
import { useEffect, useState } from "react";
import { useDrop } from "react-dnd";
import { motion } from "framer-motion";
import {
  ChefHat,
  Utensils,
  Sparkles,
  SquareArrowOutUpRight,
  Loader2,
  RotateCcw,
} from "lucide-react";

import {
  fetchIngredientsMDB,
  fetchRecipesByIngredients,
  fetchRecipeDetailsById,
} from "../apis/foodApis";
import Pagination from "./Pagination";
import IngredientTypeSelector from "./TypeSelector";
import Search from "./Search";
import PotImg from "../assets/pot.svg";
import PlateImg from "../assets/plate.svg";
import MixerImg from "../assets/mixer.svg";

import { IngredientCard, IngredientModal } from "./Ingredient";
import RecipeDetailsModal from "./RecipeDetailsModal";

// const RecipeList = ({ recipes, loading, onRecipeClick }) => {
//   if (loading) {
//     return (
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
//         {Array.from({ length: 6 }).map((_, idx) => (
//           <div
//             key={idx}
//             className="bg-white rounded-2xl shadow-lg animate-pulse p-5 h-72 flex flex-col justify-between"
//           >
//             <div className="bg-gray-200 h-40 rounded-xl mb-4"></div>
//             <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
//             <div className="h-3 bg-gray-200 rounded w-1/2"></div>
//           </div>
//         ))}
//       </div>
//     );
//   }

//   return (
//     <div className="w-full">
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//         {recipes?.map((recipe) => (
//           <div
//             key={recipe.id}
//             className="bg-white rounded-2xl shadow-lg overflow-hidden transition-transform hover:scale-105 hover:shadow-2xl flex flex-col h-auto"
//           >
//             <div className="relative group h-44">
//               <img
//                 src={recipe.image}
//                 alt={recipe.title}
//                 className="w-full h-full object-cover group-hover:opacity-80 transition duration-300"
//               />

//               <button
//                 onClick={() => onRecipeClick(recipe.id)}
//                 className="absolute top-2 right-2 p-2 rounded-full bg-red-400 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-red-500"
//               >
//                 <SquareArrowOutUpRight size={18} className="text-white" />
//               </button>
//             </div>

//             <div className="p-3 flex flex-col flex-grow justify-start">
//               <h3 className="text-base font-semibold text-gray-800 leading-snug truncate">
//                 {recipe.title}
//               </h3>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

const RecipeList = ({ recipes, loading, onRecipeClick }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl shadow-lg animate-pulse p-5 h-72 flex flex-col justify-between"
          >
            <div className="bg-gray-200 h-40 rounded-xl mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-3 bg-gray-200 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  if (!recipes || recipes.length === 0) {
    return (
      <div className="text-center p-8 bg-white/50 rounded-xl border border-amber-100">
        <p className="text-gray-500">
          No recipes found with these ingredients.
        </p>
        <p className="text-gray-500 text-sm mt-2">
          Try adding different ingredients.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {recipes.map((recipe) => (
          <div
            key={recipe.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden transition-transform hover:scale-105 hover:shadow-2xl flex flex-col h-auto"
          >
            <div className="relative group h-44">
              <img
                src={recipe.image}
                alt={recipe.title}
                className="w-full h-full object-cover group-hover:opacity-80 transition duration-300"
              />

              <button
                onClick={() => onRecipeClick(recipe.id)}
                className="absolute top-2 right-2 p-2 rounded-full bg-red-400 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-red-500"
              >
                <SquareArrowOutUpRight size={18} className="text-white" />
              </button>
            </div>

            <div className="p-3 flex flex-col flex-grow justify-start">
              <h3 className="text-base font-semibold text-gray-800 leading-snug truncate">
                {recipe.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const DragDropSection = () => {
  const [animationStep, setAnimationStep] = useState("idle");
  const [droppedIngredients, setDroppedIngredients] = useState([]);

  const [ingredients, setIngredients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const itemsPerPage = 18;

  const [selectedIngredient, setSelectedIngredient] = useState(null);
  const [isIngredientModalOpen, setIsIngredientModalOpen] = useState(false);

  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [isRecipeModalOpen, setIsRecipeModalOpen] = useState(false);
  const [loadingRecipeDetails, setLoadingRecipeDetails] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState();

  const [recipes, setRecipes] = useState([]);
  const [loadingRecipes, setLoadingRecipes] = useState(false);

  const [recipesCurrentPage, setRecipesCurrentPage] = useState(1);
  const [recipesTotalPages, setRecipesTotalPages] = useState(1);
  const recipesPerPage = 6;

  const [hasRecipes, setHasRecipes] = useState(false);

  const handleInfoClick = (ingredient) => {
    setSelectedIngredient(ingredient);
    setIsIngredientModalOpen(true);
  };

  const handleIngredientModalClose = () => setIsIngredientModalOpen(false);

  const handleRecipeClick = async (id) => {
    setLoadingRecipeDetails(true);
    setIsRecipeModalOpen(true);

    try {
      const recipeDetails = await fetchRecipeDetailsById(id);
      setSelectedRecipe(recipeDetails);
    } catch (error) {
      console.error("Failed to fetch recipe details:", error);
    } finally {
      setLoadingRecipeDetails(false);
    }
  };

  const handleRecipeModalClose = () => {
    setIsRecipeModalOpen(false);
    // reset selected recipe after the modal close animation finishes
    setTimeout(() => {
      setSelectedRecipe(null);
    }, 300);
  };

  const [{ isOver }, drop] = useDrop(() => ({
    accept: "ingredient",
    drop: (item) => {
      setDroppedIngredients((prev) => [...prev, item]);
      setAnimationStep("cooking");
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  const getAggregatedIngredients = () => {
    const ingredientCounts = {};
    droppedIngredients.forEach((ingredient) => {
      ingredientCounts[ingredient.name] =
        (ingredientCounts[ingredient.name] || 0) + 1;
    });
    return Object.entries(ingredientCounts);
  };

  const handleRemoveIngredient = (ingredientName) => {
    setDroppedIngredients((prev) => {
      const index = prev.findIndex(
        (ingredient) => ingredient.name === ingredientName
      );
      if (index !== -1) {
        const updatedIngredients = [...prev];
        updatedIngredients.splice(index, 1);
        return updatedIngredients;
      }
      return prev;
    });
  };

  const handlePageChange = (page) => setCurrentPage(page);

  const handleRecipePageChange = (page) => setRecipesCurrentPage(page);

  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    setCurrentPage(1);
  };

  const handleGenerateRecipe = async () => {
    if (droppedIngredients.length === 0) return;
    setLoadingRecipes(true);
    setRecipesCurrentPage(1);
    try {
      const ingredientNames = droppedIngredients
        .map((ingredient) => ingredient.name)
        .join(",");
      // const result = await fetchRecipesByIngredients(ingredientNames);
      const result = await fetchRecipesByIngredients(
        ingredientNames,
        1,
        recipesPerPage
      );
      if (result.success) {
        setRecipes(result.recipes);
        setRecipesTotalPages(result.pagination.total_pages || 1);
        setAnimationStep("done");
        setHasRecipes(true);
      }
      console.log("Recipes fetched:", result);
    } catch (error) {
      console.error("Error generating recipes:", error);
    } finally {
      setLoadingRecipes(false);
    }
  };

  const handleReset = () => {
    setDroppedIngredients([]);
    setRecipes([]);
    setAnimationStep("idle");
    setHasRecipes(false);
  };

  useEffect(() => {
    const fetchRecipesForPage = async () => {
      if (droppedIngredients.length === 0) return;

      setLoadingRecipes(true);
      try {
        const ingredientNames = droppedIngredients
          .map((ingredient) => ingredient.name)
          .join(",");
        const result = await fetchRecipesByIngredients(
          ingredientNames,
          recipesCurrentPage,
          recipesPerPage
        );
        if (result.success) {
          setRecipes(result.recipes);
          setRecipesTotalPages(result.pagination.total_pages || 1);
          setHasRecipes(true);
        }
      } catch (error) {
        console.error("Error fetching recipes:", error);
      } finally {
        setLoadingRecipes(false);
      }
    };

    // Only fetch if we already have recipes (meaning user has already clicked generate)
    if (hasRecipes) {
      fetchRecipesForPage();
    }
  }, [recipesCurrentPage, droppedIngredients, hasRecipes]);

  useEffect(() => {
    const fetchIngredients = async () => {
      try {
        setLoading(true);
        const { data, pagination } = await fetchIngredientsMDB(
          currentPage,
          itemsPerPage,
          searchQuery,
          selectedType !== "All" ? [selectedType] : []
        );
        setIngredients(data);
        setTotalPages(pagination.total_pages);
      } catch (error) {
        console.error("Error fetching ingredients:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchIngredients();
  }, [currentPage, selectedType, searchQuery]);

  useEffect(() => {
    if (droppedIngredients.length === 0) {
      setAnimationStep("idle");
    }

    if (recipes.length === 0) {
      setHasRecipes(false);
    }
  }, [droppedIngredients, recipes]);

  return (
    <section className="w-full flex flex-col md:flex-row h-screen max-h-[calc(100vh-110px)] gap-8 items-start px-4 md:px-8">
      <motion.article
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full md:w-1/2 md:h-auto md:max-h-full"
      >
        <div className="flex items-center gap-4 mb-4 w-full">
          <span className="w-3/4">
            <Search onSearch={handleSearch} onClear={handleClearSearch} />
          </span>
          <span className="w-1/4">
            <IngredientTypeSelector onTypeSelect={setSelectedType} />
          </span>
        </div>

        <div className="bg-gradient-to-br from-amber-50/80 via-white/90 to-orange-50/80 backdrop-blur-sm shadow-xl rounded-xl border border-amber-100 overflow-hidden">
          <div className="bg-gradient-to-r from-amber-50 via-white to-amber-50 p-2 flex items-center justify-center">
            <div className="flex items-center gap-1">
              <div className="bg-white rounded-full p-1.5">
                <Utensils className="w-5 h-5 text-red-400" />
              </div>
              <h2 className="text-xl font-bold text-gray-800">
                Ingredient Pantry
              </h2>
            </div>
          </div>

          <div className="p-4">
            {loading ? (
              <div className="flex justify-center items-center h-48">
                <div className="animate-pulse flex space-x-4">
                  <div className="rounded-full bg-amber-200 h-10 w-10"></div>
                  <div className="flex-1 space-y-4 py-1">
                    <div className="h-4 bg-amber-200 rounded w-3/4"></div>
                    <div className="space-y-2">
                      <div className="h-4 bg-amber-200 rounded"></div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-6 gap-4 auto-rows-fr">
                {ingredients.slice(0, 18).map((ingredient, index) => (
                  <IngredientCard
                    key={ingredient.id}
                    index={index}
                    ingredient={ingredient}
                    onInfoClick={handleInfoClick}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="bg-gradient-to-r from-amber-50 via-white to-amber-50 p-2 border-t border-amber-100">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        </div>
      </motion.article>

      <motion.article
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full md:w-1/2 md:h-full md:flex md:flex-col"
      >
        <div
          ref={drop}
          className="flex flex-col items-center bg-gradient-to-br from-white/90 to-yellow-50/90 backdrop-blur-md p-4 rounded-xl border h-full overflow-y-auto transition-all duration-500"
          style={{
            borderColor: isOver ? "#fcd34d" : "#fef3c7",
            transform: isOver ? "scale(1.02)" : "scale(1)",
          }}
        >
          <div className="flex items-center gap-2 mb-6">
            <ChefHat className="w-6 h-6 text-red-400" />
            <h2 className="text-xl font-bold text-gray-800">
              Recipe Generator
            </h2>
          </div>

          {/* Drop area for ingredients */}
          <motion.div
            className="flex flex-col items-center gap-4 mb-4"
            animate={isOver ? { scale: 1.1 } : { scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="w-48 h-48 flex items-center justify-center bg-gradient-to-br from-orange-100/50 to-yellow-100/50 rounded-full shadow-inner">
              {animationStep === "idle" && (
                <img className="w-40 h-40" src={PotImg} alt="Pot" />
              )}
              {animationStep === "shaking" && (
                <img
                  className="w-40 h-40 inner-animate-shake"
                  src={PotImg}
                  alt="Pot"
                />
              )}
              {animationStep === "cooking" && (
                <img
                  className="w-40 h-40 inner-animate-shake"
                  src={MixerImg}
                  alt="Mixer"
                />
              )}
              {animationStep === "done" && (
                <img className="w-40 h-40" src={PlateImg} alt="Plate" />
              )}
            </div>
            <p className="text-lg font-medium text-gray-700">
              {isOver
                ? "Adding ingredient..."
                : animationStep === "cooking"
                ? "Mixing ingredients..."
                : animationStep === "done"
                ? "Dish is ready!"
                : "Drop ingredients here to generate recipes"}
            </p>
          </motion.div>

          {droppedIngredients.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full mt-4 mb-4"
            >
              <div className="flex items-center gap-2 mb-3">
                <h4 className="text-md font-semibold text-gray-700">
                  Current Ingredient(s):
                </h4>
                <span className="text-sm text-gray-500">
                  ({droppedIngredients.length} items)
                </span>
              </div>
              <div className="flex flex-wrap gap-2 justify-start max-h-32 overflow-y-auto w-full scrollbar-thin">
                {getAggregatedIngredients().map(([name, count], index) => {
                  const ingredient = droppedIngredients.find(
                    (item) => item.name === name
                  );
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="inline-flex items-center px-3 py-1.5 rounded-full bg-white text-orange-800 border border-slate-200 text-sm font-medium gap-2"
                    >
                      {ingredient?.imageurl && (
                        <img
                          src={ingredient.imageurl}
                          alt={name}
                          className="w-7 h-7 rounded-full object-cover"
                        />
                      )}
                      <span>
                        {count} {name}
                      </span>
                      <button
                        className="hover:bg-orange-200 rounded-full p-1 transition-colors duration-200"
                        onClick={() => handleRemoveIngredient(name)}
                      >
                        <span className="text-orange-700 text-lg leading-none">
                          &times;
                        </span>
                      </button>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-4 flex justify-center gap-2">
                <button
                  onClick={handleGenerateRecipe}
                  disabled={loadingRecipes}
                  className="w-1/2 bg-red-400 text-white py-2 rounded-xl text-lg font-semibold flex items-center justify-center gap-2 hover:bg-red-500 transition-all duration-300 disabled:opacity-50"
                >
                  {loadingRecipes ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      Generate Recipe
                    </>
                  )}
                </button>

                <button
                  onClick={handleReset}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 border border-slate-300 py-2 px-4 rounded-xl font-semibold flex items-center justify-center transition-all duration-300"
                >
                  <RotateCcw className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}

          {(recipes.length > 0 || loadingRecipes) && (
            <div className="w-full mt-4">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Utensils className="w-5 h-5 text-red-400" />
                Generated Recipes
              </h3>
              <RecipeList
                recipes={recipes}
                loading={loadingRecipes}
                onRecipeClick={handleRecipeClick}
              />

              <div className="mt-4 bg-gradient-to-r from-amber-50 via-white to-amber-50 p-2 border border-amber-100 rounded-lg">
                <Pagination
                  currentPage={recipesCurrentPage}
                  totalPages={recipesTotalPages}
                  onPageChange={handleRecipePageChange}
                />
              </div>
            </div>
          )}
        </div>
      </motion.article>

      <IngredientModal
        ingredient={selectedIngredient}
        isOpen={isIngredientModalOpen}
        onClose={handleIngredientModalClose}
      />

      {isRecipeModalOpen && (
        <RecipeDetailsModal
          recipe={selectedRecipe}
          loading={loadingRecipeDetails}
          onClose={handleRecipeModalClose}
        />
      )}
    </section>
  );
};

export default DragDropSection;
//************************************************

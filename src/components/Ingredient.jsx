/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { useDrag } from "react-dnd";
import { motion, AnimatePresence } from "framer-motion";
import { Info, X, ChevronUp, ChevronDown } from "lucide-react";

export const IngredientModal = ({ ingredient, isOpen, onClose }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const maxLength = 150;
  const shouldTruncate = ingredient?.description?.length > maxLength;

  useEffect(() => {
    if (isOpen) {
      setIsExpanded(false);
    }
  }, [ingredient?.id, isOpen]);

  const toggleExpand = () => setIsExpanded(!isExpanded);

  const getTruncatedText = () => {
    if (!shouldTruncate || isExpanded) {
      return ingredient?.description;
    }
    return `${ingredient?.description?.slice(0, maxLength)}...`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/10 backdrop-blur-sm flex items-center justify-center z-50"
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full relative"
            style={{ maxHeight: "90vh" }}
          >
            <button
              onClick={onClose}
              className="absolute top-3 right-3 text-gray-600 hover:text-gray-900"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex flex-col items-center text-center h-full">
              <div className="w-72 h-72 mb-4 overflow-hidden rounded-lg flex-shrink-0">
                <img
                  src={ingredient?.imageurl}
                  alt={ingredient?.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="text-2xl font-semibold text-gray-800 mb-2 flex-shrink-0">
                {ingredient?.name}
              </h3>

              <div
                className="w-full overflow-y-auto flex-grow"
                style={{ maxHeight: "200px" }}
              >
                <div className="pr-4">
                  <p className="text-gray-600 text-base whitespace-pre-wrap">
                    {getTruncatedText()}
                  </p>

                  {shouldTruncate && (
                    <button
                      onClick={toggleExpand}
                      className="flex items-center justify-center gap-1 mt-2 text-sm text-red-400 hover:text-red-600 transition-colors duration-200 w-full"
                    >
                      <span>{isExpanded ? "Show Less" : "Show More"}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

//* v1 most stable
// export const IngredientCard = ({ ingredient, index, onInfoClick }) => {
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

//* v2
// export const IngredientCard = ({ ingredient, index, onInfoClick }) => {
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
//       className={`group relative flex flex-col bg-gradient-to-b from-white to-amber-50 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-grab active:cursor-grabbing w-20 m-1 ${
//         isDragging ? "opacity-50" : "opacity-100"
//       }`}
//     >
//       {/* Hover overlay with gradient */}
//       <div className="absolute inset-0 bg-gradient-to-t from-orange-500/20 to-yellow-300/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

//       {/* Info button with improved hover effect */}
//       <button
//         onClick={() => onInfoClick(ingredient)}
//         className="absolute top-0 right-0 p-1.5 rounded-bl-lg bg-orange-400/80 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-orange-500"
//       >
//         <Info className="w-3 h-3 text-white" />
//       </button>

//       {/* Image with soft border */}
//       <div className="w-full aspect-square p-1">
//         <div className="w-full h-full rounded-lg overflow-hidden border border-amber-100">
//           <img
//             src={ingredient.imageurl}
//             className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
//             alt={ingredient.name}
//           />
//         </div>
//       </div>

//       {/* Name label with gradient background */}
//       <div className="px-1 py-1 bg-gradient-to-r from-amber-50 to-orange-50 border-t border-amber-100">
//         <h3 className="font-medium text-xs text-center text-amber-800 truncate">
//           {ingredient.name}
//         </h3>
//       </div>
//     </motion.div>
//   );
// };

//* v3
// export const IngredientCard = ({ ingredient, index, onInfoClick }) => {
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
//       className={`group relative flex flex-col bg-gradient-to-b from-white to-amber-50 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-grab active:cursor-grabbing w-full h-full ${
//         isDragging ? "opacity-50" : "opacity-100"
//       }`}
//     >
//       <div className="absolute inset-0 bg-gradient-to-t from-orange-500/20 to-yellow-300/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

//       <button
//         onClick={() => onInfoClick(ingredient)}
//         className="absolute top-0 right-0 p-1.5 rounded-bl-lg bg-orange-400/80 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-orange-500"
//       >
//         <Info className="w-3 h-3 text-white" />
//       </button>

//       <div className="w-full aspect-square p-1">
//         <div className="w-full h-full rounded-lg overflow-hidden border border-amber-100">
//           <img
//             src={ingredient.imageurl}
//             className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
//             alt={ingredient.name}
//           />
//         </div>
//       </div>

//       <div className="px-2 py-1.5 bg-gradient-to-r from-amber-50 to-orange-50 border-t border-amber-100">
//         <h3 className="font-medium text-sm text-center text-amber-800 truncate">
//           {ingredient.name}
//         </h3>
//       </div>
//     </motion.div>
//   );
// };

//* v4
export const IngredientCard = ({ ingredient, index, onInfoClick }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "ingredient",
    item: {
      name: ingredient.name,
      id: ingredient.id,
      imageurl: ingredient.imageurl,
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className={`group relative flex flex-col bg-gradient-to-b from-white to-amber-50 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 w-full h-full ${
        isDragging ? "opacity-50" : "opacity-100"
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-orange-500/20 to-yellow-300/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      <button
        onClick={(e) => {
          e.stopPropagation();
          onInfoClick(ingredient);
        }}
        className="absolute top-0 right-0 p-1.5 rounded-bl-lg bg-orange-400/80 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-orange-500 cursor-pointer pointer-events-auto z-10"
      >
        <Info className="w-3 h-3 text-white" />
      </button>

      {/* ✅ Drag only on the image area */}
      <div
        ref={drag}
        className="w-full aspect-square cursor-grab active:cursor-grabbing"
      >
        <div className="w-full h-full rounded-lg overflow-hidden">
          <img
            src={ingredient.imageurl}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            alt={ingredient.name}
          />
        </div>
      </div>

      <div className="px-2 py-1.5 bg-gradient-to-r from-amber-50 to-orange-50 border-t border-amber-100">
        <h3 className="font-medium text-sm text-center text-amber-800 truncate">
          {ingredient.name}
        </h3>
      </div>
    </motion.div>
  );
};

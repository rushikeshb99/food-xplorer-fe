/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import { fetchIngredientTypes } from "../apis/foodApis";

const IngredientTypeSelector = ({ onTypeSelect }) => {
  const [ingredientTypes, setIngredientTypes] = useState([]);
  const [selectedType, setSelectedType] = useState("All");
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const getIngredientTypes = async () => {
      try {
        const result = await fetchIngredientTypes();
        setIngredientTypes(result.types); // Directly use 'types' array
      } catch (error) {
        console.error("Failed to fetch ingredient types:", error);
      }
    };
    getIngredientTypes();
  }, []);

  const handleTypeSelect = (type) => {
    setSelectedType(type);
    onTypeSelect(type);
    setShowDropdown(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="w-full" ref={dropdownRef}>
      <div className="relative">
        <button
          onClick={() => setShowDropdown((prev) => !prev)}
          className="w-full flex justify-between items-center bg-white border border-gray-300 rounded-xl px-4 py-3 text-gray-700 shadow-sm focus:ring-1 focus:ring-red-300 outline-none transition-all duration-300"
        >
          <span>{selectedType === "All" ? "Select Type" : selectedType}</span>
          {showDropdown ? (
            <ChevronUp className="w-5 h-5 text-gray-500" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-500" />
          )}
        </button>

        <AnimatePresence>
          {showDropdown && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute z-10 mt-2 w-full bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto overflow-x-hidden"
            >
              {["All", ...ingredientTypes].map((type) => (
                <motion.div
                  key={type}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`cursor-pointer px-4 py-2 text-gray-700 transition-all duration-150 ${
                    selectedType === type
                      ? "bg-red-100 font-medium text-red-400"
                      : "hover:bg-gray-100"
                  }`}
                  onClick={() => handleTypeSelect(type)}
                >
                  {type}
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default IngredientTypeSelector;

/* eslint-disable react/prop-types */
import { useState } from "react";

import searchIcon from "../assets/search.svg";

const Search = ({ onSearch, onClear }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = () => {
    if (searchTerm.trim()) {
      onSearch(searchTerm);
    }
  };

  const clearSearch = () => {
    setSearchTerm("");
    onClear();
  };

  return (
    <div className="relative w-full">
      <input
        type="text"
        placeholder="Search for an ingredient..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full p-2.5 text-lg rounded-2xl shadow-sm bg-white border border-gray-300 focus:ring-1 focus:ring-red-300 outline-none"
        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
      />

      {/* Search Button */}
      <button
        onClick={handleSearch}
        className="absolute right-0 top-1/2 transform -translate-y-1/2 p-2 bg-red-400 hover:bg-red-400 rounded-e-2xl"
      >
        <img src={searchIcon} alt="Search" className="w-8 h-8 opacity-90" />
      </button>

      {/* Clear Button */}
      {searchTerm && (
        <button
          onClick={clearSearch}
          className="absolute right-16 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
        >
          <span className="text-2xl">&times;</span>
        </button>
      )}
    </div>
  );
};

export default Search;

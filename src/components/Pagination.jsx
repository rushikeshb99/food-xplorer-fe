/* eslint-disable react/prop-types */
import { ChevronLeft, ChevronRight } from "lucide-react";

//* v1
// const Pagination = ({ currentPage, totalPages, onPageChange }) => {
//   const maxPageNumbersToShow = 4;
//   const getPageNumbers = () => {
//     let startPage = Math.max(
//       currentPage - Math.floor(maxPageNumbersToShow / 2),
//       1
//     );
//     let endPage = startPage + maxPageNumbersToShow - 1;

//     if (endPage > totalPages) {
//       endPage = totalPages;
//       startPage = Math.max(endPage - maxPageNumbersToShow + 1, 1);
//     }

//     const pages = [];
//     for (let i = startPage; i <= endPage; i++) {
//       pages.push(i);
//     }
//     return pages;
//   };

//   return (
//     <div className="flex justify-center items-center gap-2 mt-4">
//       <button
//         onClick={() => onPageChange(1)}
//         disabled={currentPage === 1}
//         className="px-3 py-1 rounded-lg bg-white border border-slate-300 hover:bg-orange-200 disabled:opacity-50"
//       >
//         First
//       </button>

//       <button
//         onClick={() => onPageChange(currentPage - 1)}
//         disabled={currentPage === 1}
//         className="px-2 py-1 rounded-lg bg-white border border-slate-300 hover:bg-orange-200 hover:text-slate-600 disabled:opacity-50"
//       >
//         <ChevronLeft />
//       </button>

//       {getPageNumbers().map((page) => (
//         <button
//           key={page}
//           onClick={() => onPageChange(page)}
//           className={`px-3 py-1 rounded-lg border border-slate-300 ${
//             page === currentPage
//               ? "bg-orange-400 text-white"
//               : "bg-white hover:bg-orange-200"
//           }`}
//         >
//           {page}
//         </button>
//       ))}

//       <button
//         onClick={() => onPageChange(currentPage + 1)}
//         disabled={currentPage === totalPages}
//         className="px-2 py-1 rounded-lg bg-white border border-slate-300 hover:bg-orange-200 hover:text-slate-600 disabled:opacity-50"
//       >
//         <ChevronRight />
//       </button>

//       <button
//         onClick={() => onPageChange(totalPages)}
//         disabled={currentPage === totalPages}
//         className="px-3 py-1 rounded-lg bg-white border border-slate-300 hover:bg-orange-200 disabled:opacity-50"
//       >
//         Last
//       </button>
//     </div>
//   );
// };

// Updated Pagination component

//* v2
const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const visiblePages = pages.filter(
    (page) =>
      page === 1 ||
      page === totalPages ||
      (page >= currentPage - 1 && page <= currentPage + 1)
  );

  const renderPageButtons = () => {
    const result = [];
    let lastPage = 0;

    visiblePages.forEach((page) => {
      if (lastPage && page - lastPage > 1) {
        result.push(
          <span key={`ellipsis-${page}`} className="px-2 text-amber-400">
            ...
          </span>
        );
      }
      result.push(
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-medium transition-all duration-200 ${
            currentPage === page
              ? "bg-gradient-to-r from-orange-400 to-amber-500 text-white shadow-md"
              : "text-amber-700 hover:bg-amber-100"
          }`}
        >
          {page}
        </button>
      );
      lastPage = page;
    });

    return result;
  };

  return (
    <div className="flex items-center justify-center gap-1">
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="w-8 h-8 flex items-center justify-center rounded-full text-amber-700 disabled:text-amber-300 hover:bg-amber-100 disabled:hover:bg-transparent transition-colors duration-200"
      >
        <ChevronLeft size={18} />
      </button>

      {renderPageButtons()}

      <button
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="w-8 h-8 flex items-center justify-center rounded-full text-amber-700 disabled:text-amber-300 hover:bg-amber-100 disabled:hover:bg-transparent transition-colors duration-200"
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
};

export default Pagination;

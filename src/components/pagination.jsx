import React from "react";

const serif = { fontFamily: "'Georgia', 'Times New Roman', serif" };

const Pagination = ({ totalItems, itemsPerPage, currentPage, setCurrentPage }) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePageClick = (page) => setCurrentPage(page);

  const getPageNumbers = () => {
    const pages = [];
    const showEllipsis = totalPages > 7;

    if (!showEllipsis) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 4) {
        for (let i = 1; i <= 5; i++) pages.push(i);
        pages.push("ellipsis");
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 3) {
        pages.push(1);
        pages.push("ellipsis");
        for (let i = totalPages - 4; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push("ellipsis");
        for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
        pages.push("ellipsis");
        pages.push(totalPages);
      }
    }

    return pages;
  };

  if (totalPages <= 1) return null;

  return (
    <div className="flex flex-col items-center gap-3 py-10" style={serif}>
      {/* Page info label */}
      <p className="text-xs uppercase tracking-widest text-gray-400" style={serif}>
        Page{" "}
        <span className="text-[#1C2B46] font-bold">{currentPage}</span>
        {" "}of{" "}
        <span className="text-[#1C2B46] font-bold">{totalPages}</span>
      </p>

      <div className="flex items-center gap-1.5">
        {/* Prev */}
        <button
          onClick={handlePrevPage}
          disabled={currentPage === 1}
          title="Previous page"
          className="flex items-center justify-center w-9 h-9 rounded-lg border border-gray-200 bg-white text-[#1C2B46] hover:bg-[#1C2B46] hover:text-white hover:border-[#1C2B46] transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-[#1C2B46] disabled:hover:border-gray-200 shadow-sm"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Page numbers */}
        {getPageNumbers().map((page, index) =>
          page === "ellipsis" ? (
            <span
              key={`ellipsis-${index}`}
              className="w-9 h-9 flex items-center justify-center text-gray-400 text-sm select-none"
            >
              ···
            </span>
          ) : (
            <button
              key={page}
              onClick={() => handlePageClick(page)}
              title={`Go to page ${page}`}
              className={`w-9 h-9 rounded-lg text-sm font-semibold transition-all duration-200 border ${
                page === currentPage
                  ? "bg-[#1C2B46] text-white border-[#1C2B46] shadow-md"
                  : "bg-white text-gray-600 border-gray-200 hover:border-[#1C2B46]/40 hover:text-[#1C2B46] shadow-sm"
              }`}
              style={serif}
            >
              {page}
            </button>
          )
        )}

        {/* Next */}
        <button
          onClick={handleNextPage}
          disabled={currentPage === totalPages}
          title="Next page"
          className="flex items-center justify-center w-9 h-9 rounded-lg border border-gray-200 bg-white text-[#1C2B46] hover:bg-[#1C2B46] hover:text-white hover:border-[#1C2B46] transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-[#1C2B46] disabled:hover:border-gray-200 shadow-sm"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Progress bar */}
      <div className="w-48 h-0.5 bg-gray-200 rounded-full overflow-hidden mt-1">
        <div
          className="h-full bg-gradient-to-r from-[#1C2B46] to-[#C4A35A] rounded-full transition-all duration-300"
          style={{ width: `${(currentPage / totalPages) * 100}%` }}
        />
      </div>
    </div>
  );
};

export default Pagination;
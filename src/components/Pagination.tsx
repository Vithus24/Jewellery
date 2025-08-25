interface PaginationProps {
  currentPage: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalItems,
  itemsPerPage,
  onPageChange,
}: PaginationProps) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center mt-6 space-x-2">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3 py-1 sm:px-4 sm:py-2 bg-gold text-white rounded disabled:opacity-50 text-xs sm:text-sm"
      >
        Previous
      </button>
      <span className="px-3 py-1 sm:px-4 sm:py-2 text-xs sm:text-sm">
        Page {currentPage} of {totalPages}
      </span>
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-3 py-1 sm:px-4 sm:py-2 bg-gold text-white rounded disabled:opacity-50 text-xs sm:text-sm"
      >
        Next
      </button>
    </div>
  );
}
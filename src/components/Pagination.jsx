import { cn } from '../lib/utils';

function Pagination({ page, setPage, totalItems, isLoading, perPage }) {
  const totalPages = Math.ceil(totalItems / (perPage || 10));

  const handlePageChange = (page) => {
    if (page > 0 && page <= totalPages) {
      setPage(page);
    }
  };

  const handleNextPage = () => {
    if (page < totalPages) {
      setPage(page + 1);
    }
  };

  const handlePrevPage = () => {
    if (page > 1) {
      setPage(page - 1);
    }
  };

  if (totalPages <= 1) return null;

  // Loading skeleton
  if (isLoading) {
    const totalPages = 5;

    return (
      <div className="flex items-center gap-2 lg:gap-4 mt-6">
        <button
          className="py-3 lg:py-4 max-[400px]:w-10 w-12 lg:w-16 h-max text-center font-poppins text-base sm:text-lg lg:text-xl font-normal leading-[26px] text-white"
          disabled={true}
        >
          prev
        </button>
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index}
            className={cn(
              'py-3 lg:py-4 max-[400px]:w-10 w-12 lg:w-16 h-max text-center font-poppins text-base sm:text-lg lg:text-xl font-normal leading-[26px]  rounded-[4px] bg-[#0F2836] text-[#FFF] animate-pulse'
            )}
            disabled={true}
          >
            <span className="invisible">0</span>
          </button>
        ))}
        <button
          className="py-3 lg:py-4 max-[400px]:w-10 w-12 lg:w-16 h-max text-center font-poppins text-base sm:text-lg lg:text-xl font-normal leading-[26px] text-white"
          disabled={true}
        >
          Next
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 lg:gap-4 mt-6">
      <button
        className="py-3 lg:py-4 max-[400px]:w-10 w-12 lg:w-16 h-max text-center font-poppins text-base sm:text-lg lg:text-xl font-normal leading-[26px] text-white"
        onClick={handlePrevPage}
        disabled={page === 1}
      >
        prev
      </button>
      {Array.from({ length: totalPages }, (_, index) => (
        <button
          key={index}
          className={cn(
            'py-3 lg:py-4 max-[400px]:w-10 w-12 lg:w-16 h-max text-center font-poppins text-base sm:text-lg lg:text-xl font-normal leading-[26px]  rounded-[4px]',
            {
              'bg-[#F9FD9E] text-[#0F2836]': page === index + 1,
              'bg-[#0F2836] text-[#FFF]': page !== index + 1,
            }
          )}
          onClick={() => handlePageChange(index + 1)}
        >
          {index + 1}
        </button>
      ))}
      <button
        className="py-3 lg:py-4 max-[400px]:w-10 w-12 lg:w-16 h-max text-center font-poppins text-base sm:text-lg lg:text-xl font-normal leading-[26px] text-white"
        onClick={handleNextPage}
        disabled={page === totalPages}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;

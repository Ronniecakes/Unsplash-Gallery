export default function Pagination({
  currentPage,
  setCurrentPage,
  totalResults,
  imagesPerPage,
}) {
  const totalPages = Math.ceil(totalResults / imagesPerPage);

  if (totalPages <= 1) return null;

  return (
    <div className="flex flex-col items-center justify-center h-full">
      <div className="flex items-center gap-3">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
          className="px-4 py-1.5 rounded-full text-xs border border-slate-700 text-slate-400 disabled:opacity-40"
        >
          Previous
        </button>

        {Array.from({ length: Math.min(5, totalPages) }).map((_, i) => {
          const page = i + 1;
          return (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-8 h-8 rounded-full text-xs transition ${
                currentPage === page
                  ? "bg-emerald-500 text-black"
                  : "border border-slate-700 text-slate-400 hover:border-slate-500"
              }`}
            >
              {page}
            </button>
          );
        })}

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((p) => p + 1)}
          className="px-4 py-1.5 rounded-full text-xs border border-slate-700 text-slate-400 disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
}

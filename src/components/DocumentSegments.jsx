export default function DocumentSegments({ data, onJump }) {
    const segments =
      data?.segments?.aggregated_segments || {};
  
    return (
      <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-200">
       <h2 className="text-lg font-semibold mb-4 sticky top-0 bg-white py-2 z-10">
          Document Segments
        </h2>
  
        <div className="space-y-3 text-sm">
          {Object.entries(segments).map(
            ([key, value], index) => (
              <div key={index} className="border-b pb-2">
                <p className="font-medium capitalize mb-1">
                  {key.replace(/_/g, " ")}
                </p>
  
                <div className="flex flex-wrap gap-2">
                  {value.page_ranges.map((range, i) => {
                    const pages = [];
  
                    for (
                      let p = range.start;
                      p <= range.end;
                      p++
                    ) {
                      pages.push(p);
                    }
  
                    return pages.map((pageNum) => (
                      <button
                        key={pageNum}
                        onClick={() => onJump(pageNum)}
                        className="px-3 py-1 text-xs font-medium bg-gray-100 border border-gray-200 rounded hover:bg-gray-200 transition">
                        Page {pageNum}
                      </button>
                    ));
                  })}
                </div>
              </div>
            )
          )}
        </div>
      </div>
    );
  }
  
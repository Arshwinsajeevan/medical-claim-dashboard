import { Document, Page, pdfjs } from "react-pdf";
import { useState, useRef, useEffect } from "react";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "react-pdf/node_modules/pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

const BASE_SCALE = 1.2; // 100%
const ZOOM_STEP = 0.12; // 10%
const MIN_SCALE = 0.6;
const MAX_SCALE = 3;

export default function PdfViewer({ jumpPage }) {
  const [numPages, setNumPages] = useState(null);
  const [scale, setScale] = useState(BASE_SCALE);
  const pageRefs = useRef({});

  const handleLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  useEffect(() => {
    if (!jumpPage) return;

    const target = pageRefs.current[jumpPage];
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [jumpPage]);

  const zoomIn = () => {
    setScale((prev) =>
      prev + ZOOM_STEP <= MAX_SCALE ? prev + ZOOM_STEP : prev
    );
  };

  const zoomOut = () => {
    setScale((prev) =>
      prev - ZOOM_STEP >= MIN_SCALE ? prev - ZOOM_STEP : prev
    );
  };

  const displayPercentage = Math.round((scale / BASE_SCALE) * 100);

  return (
    <div className="h-full relative">
      {/* Zoom Controls */}
      <div className="absolute top-4 right-4 z-10 flex flex-col items-center gap-2 bg-white border border-gray-100 shadow-sm rounded-xl p-2">
        <button
          onClick={zoomIn}
          className="w-8 h-8 bg-gray-100 border border-grey-100 rounded text-lg font-bold hover:bg-gray-200"
        >
          +
        </button>

        <span className="text-xs font-medium">{displayPercentage}%</span>

        <button
          onClick={zoomOut}
          className="w-8 h-8 bg-gray-100 border rounded text-lg font-bold hover:bg-gray-200"
        >
          −
        </button>
      </div>

      {/* Scrollable PDF */}
      <div className="h-full overflow-auto p-4">
        <Document file="/final.pdf" onLoadSuccess={handleLoadSuccess}>
          {!numPages && (
            <p className="text-sm text-gray-500">Loading document...</p>
          )}

          {numPages &&
            Array.from({ length: numPages }, (_, index) => {
              const pageNumber = index + 1;

              return (
                <div
                  key={pageNumber}
                  ref={(el) => (pageRefs.current[pageNumber] = el)}
                  className="mb-6"
                >
                  <Page
                    pageNumber={pageNumber}
                    scale={scale}
                    renderAnnotationLayer={false}
                  />
                </div>
              );
            })}
        </Document>
      </div>
    </div>
  );
}

import { useState } from "react";

import PdfViewer from "./components/PdfViewer";
import ClaimSummary from "./components/ClaimSummary";
import PatientInfo from "./components/PatientInfo";
import BillsSection from "./components/BillsSection";
import AuditIssues from "./components/AuditIssues";
import DocumentSegments from "./components/DocumentSegments";

import data from "./data/data.json";

function App() {
  const [jumpPage, setJumpPage] = useState(null);

  return (
    <div className="h-screen grid grid-cols-2 overflow-hidden">
      <div className="h-full bg-white border-r border-gray-200 overflow-hidden">
        <PdfViewer jumpPage={jumpPage} />
      </div>

      <div className="h-full overflow-auto bg-gray-100 p-8 space-y-8">
        <ClaimSummary data={data} />
        <PatientInfo data={data} />
        <BillsSection data={data} />
        <AuditIssues data={data} />
        <DocumentSegments data={data} onJump={setJumpPage} />
      </div>
    </div>
  );
}

export default App;

import { useState } from "react";
import formatCurrency from "../utils/formatCurrency";
import BillItemsTable from "./BillItemsTable";

export default function BillsSection({ data }) {
  const bills = data?.edited_data?.nme_analysis?.bills || [];

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
      <h2 className="text-lg font-semibold mb-6 sticky top-0 bg-white py-2 z-10">
        Bills
      </h2>

      {bills.length === 0 && (
        <p className="text-sm text-gray-500">No bills available.</p>
      )}

      {bills.map((billBlock) => (
        <BillCard key={billBlock?.bill?.invoice_number} billBlock={billBlock} />
      ))}
    </div>
  );
}

function BillCard({ billBlock }) {
  const [open, setOpen] = useState(false);

  const bill = billBlock?.bill;
  const items = billBlock?.items || [];

  if (!bill) return null;

  return (
    <div className="mb-4 border rounded-lg overflow-hidden">
      <div
        className="flex justify-between items-center p-4 bg-gray-50 hover:bg-gray-100 transition cursor-pointer"
        onClick={() => setOpen((prev) => !prev)}
      >
        <div>
          <p className="font-medium">{bill?.invoice_number}</p>
          <p className="text-xs text-gray-500">{bill?.bill_date}</p>
        </div>

        <div className="text-right">
          <p className="font-semibold">{formatCurrency(bill?.net_amount)}</p>
          <p className="text-xs text-gray-500">Page {bill?.page_number}</p>
        </div>
      </div>

      {open && (
        <div className="p-4 bg-white">
          <BillItemsTable items={items} />
        </div>
      )}
    </div>
  );
}

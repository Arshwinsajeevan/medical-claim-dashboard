import formatCurrency from "../utils/formatCurrency";

export default function BillItemsTable({ items = [] }) {
  if (items.length === 0) {
    return <p className="text-sm text-gray-500">No items available.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="border-b bg-gray-50">
            <th className="text-left p-3">Item</th>
            <th className="text-left p-3">Category</th>
            <th className="text-right p-3">Amount</th>
            <th className="text-center p-3">NME</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item) => (
            <tr
              key={`${item?.item_name}-${item?.final_amount}`}
              className={
                item?.is_nme ? "bg-red-50 border-l-4 border-red-400" : ""
              }
            >
              <td className="p-3 align-top">
                <div className="font-medium">{item?.item_name}</div>

                {item?.is_nme && item?.deduction_reason && (
                  <div className="text-xs text-red-600 mt-1">
                    {item.deduction_reason}
                  </div>
                )}
              </td>

              <td className="p-3">{item?.category}</td>

              <td className="p-3 text-right">
                {formatCurrency(item?.final_amount)}
              </td>

              <td className="p-3 text-center">
                {item?.is_nme ? (
                  <span className="text-red-600 font-semibold">Yes</span>
                ) : (
                  "No"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

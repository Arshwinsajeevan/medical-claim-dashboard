import formatCurrency from "../utils/formatCurrency";

export default function ClaimSummary({ data }) {
  const audit = data?.audit_analysis;

  if (!audit) return null;

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
      <h2 className="text-lg font-semibold mb-6 sticky top-0 bg-white py-2 z-10">
        Claim Summary
      </h2>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wide">
            Claim ID
          </p>
          <p className="text-base font-semibold">{data?.claim_id}</p>
        </div>

        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wide">Type</p>
          <p className="text-base font-medium">{data?.claim_type}</p>
        </div>

        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wide">
            Status
          </p>
          <span className="inline-block px-2 py-1 text-xs font-medium rounded bg-red-100 text-red-700">
            {audit.status}
          </span>
        </div>

        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wide">
            Claimed Amount
          </p>
          <p className="text-base font-medium">
            {formatCurrency(audit.original_claimed_amount)}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wide">
            Total Bills
          </p>
          <p className="text-base font-medium">
            {formatCurrency(audit.true_total_of_bills)}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wide">
            Discrepancy
          </p>
          <p className="text-base font-semibold text-red-600">
            {formatCurrency(audit.discrepancy_amount)}
          </p>
        </div>
      </div>

      {audit.discrepancy_reason && (
        <div className="mt-5 text-xs text-gray-600 bg-gray-50 p-3 rounded-lg">
          <strong>Reason:</strong> {audit.discrepancy_reason}
        </div>
      )}
    </div>
  );
}

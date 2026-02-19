import formatCurrency from "../utils/formatCurrency";

export default function AuditIssues({ data }) {
  const audit = data?.audit_analysis;

  if (!audit) return null;

  const medicalIssues = audit?.medical_legibility?.flagged_items || [];

  const policyViolations = audit?.policy_violations || [];

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
      <h2 className="text-lg font-semibold mb-6 sticky top-0 bg-white py-2 z-10">
        Audit Issues
      </h2>

      {/* Medical Legibility */}
      <div className="mb-8">
        <h3 className="font-medium mb-3">
          Medical Legibility Issues ({medicalIssues.length})
        </h3>

        {medicalIssues.length === 0 ? (
          <p className="text-sm text-gray-500">
            No medical legibility issues found.
          </p>
        ) : (
          <div className="space-y-3">
            {medicalIssues.map((issue) => (
              <div
                key={issue?.item_name}
                className="p-4 bg-yellow-50 rounded-lg border border-yellow-200"
              >
                <p className="font-medium text-sm">{issue?.item_name}</p>

                <p className="text-xs text-gray-600">
                  Reason: {issue?.flag_reason}
                </p>

                <p className="text-xs text-gray-600">
                  Recommendation: {issue?.recommendation}
                </p>
              </div>
            ))}
          </div>
        )}

        {audit?.medical_legibility?.summary && (
          <div className="mt-4 text-xs text-gray-600 bg-gray-50 p-3 rounded-lg">
            <strong>Summary:</strong> {audit.medical_legibility.summary}
          </div>
        )}
      </div>

      {/* Policy Violations */}
      <div>
        <h3 className="font-medium mb-3">
          Policy Violations ({policyViolations.length})
        </h3>

        {policyViolations.length === 0 ? (
          <p className="text-sm text-gray-500">No policy violations found.</p>
        ) : (
          <div className="space-y-3">
            {policyViolations.map((violation) => (
              <div
                key={`${violation?.item_name}-${violation?.rule_name}`}
                className="p-4 bg-red-50 rounded-lg border border-red-200"
              >
                <p className="font-medium text-sm">{violation?.item_name}</p>

                <p className="text-xs text-gray-600">
                  Rule: {violation?.rule_name}
                </p>

                <p className="text-xs text-gray-600">
                  Impacted Amount: {formatCurrency(violation?.amount_impacted)}
                </p>

                <p className="text-xs text-gray-600">
                  Recommendation: {violation?.recommendation}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

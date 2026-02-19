export default function PatientInfo({ data }) {
  const patient = data?.edited_data?.patient_summary?.patient_details;

  if (!patient) return null;

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
      <h2 className="text-lg font-semibold mb-6 sticky top-0 bg-white py-2 z-10">
        Patient Information
      </h2>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wide">Name</p>
          <p className="text-base font-medium">{patient?.patient_name}</p>
        </div>

        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wide">
            Date of Birth
          </p>
          <p className="text-base font-medium">{patient?.patient_dob}</p>
        </div>

        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wide">
            Policy Number
          </p>
          <p className="text-base font-medium">{patient?.patient_policy_no}</p>
        </div>

        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wide">Phone</p>
          <p className="text-base font-medium">{patient?.patient_mobile}</p>
        </div>

        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wide">Email</p>
          <p className="text-base font-medium break-all">
            {patient?.patient_email}
          </p>
        </div>
      </div>
    </div>
  );
}

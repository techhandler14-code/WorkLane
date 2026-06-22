const styles = {
  active: "bg-green-50 text-green-700 border border-green-200",
  completed: "bg-blue-50 text-blue-700 border border-blue-200",
  archived: "bg-neutral-100 text-neutral-500 border border-neutral-200",
  draft: "bg-neutral-100 text-neutral-500 border border-neutral-200",
  submitted: "bg-yellow-50 text-yellow-700 border border-yellow-200",
  approved: "bg-green-50 text-green-700 border border-green-200",
  revision_requested: "bg-red-50 text-red-600 border border-red-200",
};

const labels = {
  active: "Active",
  completed: "Completed",
  archived: "Archived",
  draft: "Draft",
  submitted: "Submitted",
  approved: "Approved",
  revision_requested: "Revision Requested",
};

const StatusPill = ({ status }) => {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
        styles[status] || "bg-neutral-100 text-neutral-500"
      }`}
    >
      {labels[status] || status}
    </span>
  );
};

export default StatusPill;
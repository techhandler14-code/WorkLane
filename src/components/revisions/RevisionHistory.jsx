import { formatDate } from "../../utils/formatDate";

const RevisionHistory = ({ revisions, loading, onResolve }) => {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-6">
        <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (revisions.length === 0) {
    return (
      <div className="text-center py-6">
        <p className="text-sm text-neutral-400">No revision requests</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {revisions.map((revision) => (
        <div
          key={revision.id}
          className={`border rounded-lg p-4 ${
            revision.resolvedAt
              ? "bg-neutral-50 border-neutral-200"
              : "bg-orange-50 border-orange-200"
          }`}
        >
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-neutral-600">
                v{revision.versionNumber}
              </span>
              <span
                className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                  revision.resolvedAt
                    ? "bg-green-100 text-green-700"
                    : "bg-orange-100 text-orange-700"
                }`}
              >
                {revision.resolvedAt ? "Resolved" : "Pending"}
              </span>
            </div>
            <span className="text-xs text-neutral-400">
              {formatDate(revision.requestedAt)}
            </span>
          </div>

          <p className="text-sm text-neutral-700 mb-3">
            {revision.reason}
          </p>

          {!revision.resolvedAt && onResolve && (
            <button
              onClick={() => onResolve(revision.id)}
              className="text-xs font-medium text-blue-600 hover:text-blue-700 transition"
            >
              Mark as resolved
            </button>
          )}

          {revision.resolvedAt && (
            <p className="text-xs text-neutral-500">
              Resolved on {formatDate(revision.resolvedAt)}
            </p>
          )}
        </div>
      ))}
    </div>
  );
};

export default RevisionHistory;
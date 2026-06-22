import { formatDate } from "../../utils/formatDate";

const VersionHistory = ({ versions, loading }) => {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-10">
        <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (versions.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-sm text-neutral-400">No files linked yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {versions.map((version) => (
        <div
          key={version.id}
          className="flex items-center justify-between px-4 py-3 bg-white border border-neutral-200 rounded-lg hover:border-neutral-300 transition"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="shrink-0 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-neutral-100 text-neutral-600 border border-neutral-200">
              v{version.versionNumber}
            </span>

            <div className="min-w-0">
              <p className="text-sm font-medium text-neutral-900 truncate">
                {version.fileName}
              </p>
              {version.note && (
                <p className="text-xs text-neutral-400 truncate">
                  {version.note}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0 ml-4">
            <span className="text-xs text-neutral-400">
              {formatDate(version.uploadedAt)}
            </span>
            <a
              href={version.fileURL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-xs font-medium text-blue-600 hover:underline"
            >
              Open file
            </a>
          </div>
        </div>
      ))}
    </div>
  );
};

export default VersionHistory;
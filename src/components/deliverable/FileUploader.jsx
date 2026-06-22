import { useState } from "react";
import { useDispatch } from "react-redux";
import { uploadVersionThunk } from "../../features/versions/versionsThunks";

const FileUploader = ({ deliverable, onSuccess }) => {
  const dispatch = useDispatch();
  const [fileURL, setFileURL] = useState("");
  const [fileName, setFileName] = useState("");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const isValidURL = (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fileURL.trim()) return;

    if (!isValidURL(fileURL.trim())) {
      setError("Please enter a valid URL including https://");
      return;
    }

    setSubmitting(true);
    setError(null);

    const result = await dispatch(
      uploadVersionThunk({
        deliverableId: deliverable.id,
        fileURL: fileURL.trim(),
        fileName: fileName.trim() || fileURL.trim(),
        currentVersion: deliverable.currentVersion,
        note,
      })
    );

if (uploadVersionThunk.fulfilled.match(result)) {
  setFileURL("");
  setFileName("");
  setNote("");
  if (onSuccess) onSuccess();
} else {
  console.error("Upload version rejected:", result.payload || result.error);
  setError("Failed to save version. Try again.");
}

    setSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label className="block text-xs font-medium text-neutral-600 mb-1.5">
          File URL <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={fileURL}
          onChange={(e) => setFileURL(e.target.value)}
          placeholder="https://drive.google.com/file/..."
          disabled={submitting}
          className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-md bg-white text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition disabled:opacity-50"
        />
        <p className="text-xs text-neutral-400 mt-1">
          Paste a Google Drive, Dropbox, Figma, or any shareable link
        </p>
      </div>

      <div>
        <label className="block text-xs font-medium text-neutral-600 mb-1.5">
          File name (optional)
        </label>
        <input
          type="text"
          value={fileName}
          onChange={(e) => setFileName(e.target.value)}
          placeholder="e.g. Homepage Design v2.fig"
          disabled={submitting}
          className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-md bg-white text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition disabled:opacity-50"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-neutral-600 mb-1.5">
          Version note (optional)
        </label>
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="e.g. Updated colors per client feedback"
          disabled={submitting}
          className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-md bg-white text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition disabled:opacity-50"
        />
      </div>

      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}

      <button
        type="submit"
        disabled={submitting || !fileURL.trim()}
        className="w-full py-2.5 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {submitting ? "Saving..." : `Save as v${deliverable.currentVersion + 1}`}
      </button>
    </form>
  );
};

export default FileUploader;
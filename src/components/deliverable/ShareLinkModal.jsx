import { useState } from "react";
import { useDispatch } from "react-redux";
import { generateShareLinkThunk } from "../../features/deliverables/deliverablesThunks";

const ShareLinkModal = ({ deliverable, onClose, onSuccess }) => {
  const dispatch = useDispatch();
  const [expiryDays, setExpiryDays] = useState(30);
  const [loading, setLoading] = useState(false);
  const [shareLink, setShareLink] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    const result = await dispatch(
      generateShareLinkThunk({
        deliverableId: deliverable.id,
        expiryDays,
      })
    );

    if (generateShareLinkThunk.fulfilled.match(result)) {
      const link = `${window.location.origin}/share/${result.payload.shareToken}`;
      setShareLink(link);
      if (onSuccess) onSuccess();
    }

    setLoading(false);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (shareLink) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
        <div className="bg-white rounded-lg border border-neutral-200 shadow-sm w-full max-w-md p-6">

          <h2 className="text-base font-semibold text-neutral-900 mb-1">
            Share link created
          </h2>
          <p className="text-sm text-neutral-500 mb-5">
            Send this link to your client. They can view and approve deliverables without logging in.
          </p>

          <div className="space-y-3">
            <div className="flex items-center gap-2 p-3 bg-neutral-50 border border-neutral-200 rounded-lg">
              <input
                type="text"
                value={shareLink}
                readOnly
                className="flex-1 bg-transparent text-xs text-neutral-600 outline-none"
              />
              <button
                onClick={handleCopyLink}
                className="text-xs font-medium text-blue-600 hover:text-blue-700 transition"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>

            <p className="text-xs text-neutral-400">
              Link expires in {expiryDays} days
            </p>
          </div>

          <div className="flex items-center gap-3 mt-6">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 text-sm font-medium text-neutral-600 border border-neutral-300 rounded-md hover:bg-neutral-50 transition"
            >
              Close
            </button>
            <button
              onClick={handleCopyLink}
              className="flex-1 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition"
            >
              Copy & Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="bg-white rounded-lg border border-neutral-200 shadow-sm w-full max-w-md p-6">

        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-semibold text-neutral-900">
            Generate share link
          </h2>
          <button
            onClick={onClose}
            className="text-neutral-400 hover:text-neutral-600 transition"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <p className="text-sm text-neutral-500 mb-5">
          Create a unique link for your client to review and approve this deliverable.
        </p>

        <div className="mb-5">
          <label className="block text-xs font-medium text-neutral-600 mb-2">
            Link expiry
          </label>
          <div className="flex items-center gap-3">
            <input
              type="number"
              min="1"
              max="365"
              value={expiryDays}
              onChange={(e) => setExpiryDays(parseInt(e.target.value) || 1)}
              disabled={loading}
              className="w-16 px-3 py-2 text-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            />
            <span className="text-sm text-neutral-600">days</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 text-sm font-medium text-neutral-600 border border-neutral-300 rounded-md hover:bg-neutral-50 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="flex-1 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? "Generating..." : "Generate link"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShareLinkModal;
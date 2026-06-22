import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchDeliverableByIdThunk, updateDeliverableStatusThunk } from "../../features/deliverables/deliverablesThunks";
import useVersions from "../../hooks/useVersions";
import useRevisions from "../../hooks/useRevisions";
import FileUploader from "../../components/deliverable/FileUploader";
import VersionHistory from "../../components/deliverable/VersionHistory";
import ShareLinkModal from "../../components/deliverable/ShareLinkModal";
import RevisionHistory from "../../components/revisions/RevisionHistory";
import StatusPill from "../../components/common/StatusPill";
import { DELIVERABLE_STATUS } from "../../constants";
import { markRevisionResolvedThunk } from "../../features/revisions/revisionsThunks";

const statusTransitions = {
  draft: ["submitted"],
  submitted: ["draft"],
  revision_requested: ["submitted"],
  approved: [],
};

const statusLabels = {
  submitted: "Mark as Submitted",
  draft: "Revert to Draft",
};

const DeliverablePage = () => {
  const { projectId, deliverableId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showUploader, setShowUploader] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);

  const deliverable = useSelector((state) => state.deliverables.activeDeliverable);
  const { versions, loading: versionsLoading } = useVersions(deliverableId);
  const { revisions, loading: revisionsLoading } = useRevisions(deliverableId);

  useEffect(() => {
    if (deliverableId) {
      dispatch(fetchDeliverableByIdThunk(deliverableId));
    }
  }, [deliverableId, dispatch]);

  const handleStatusChange = async (newStatus) => {
    await dispatch(updateDeliverableStatusThunk({
      deliverableId,
      status: newStatus,
    }));
  };

  const handleUploadSuccess = () => {
    setShowUploader(false);
    dispatch(fetchDeliverableByIdThunk(deliverableId));
  };

  if (!deliverable) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const nextStatuses = statusTransitions[deliverable.status] || [];

  return (
    <div className="p-8 max-w-3xl">

      {/* Back link */}
      <button
        onClick={() => navigate(`/projects/${projectId}`)}
        className="flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-700 transition mb-6"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        Back to project
      </button>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-neutral-900">
            {deliverable.name}
          </h1>
          <div className="flex items-center gap-3 mt-2">
            <StatusPill status={deliverable.status} />
            {deliverable.currentVersion > 0 && (
              <span className="text-xs text-neutral-400">
                v{deliverable.currentVersion} current
              </span>
            )}
          </div>
        </div>

        {/* Status action buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setShowShareModal(true)}
            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-neutral-700 border border-neutral-300 rounded-md hover:bg-neutral-50 transition"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
            Share
          </button>

          {nextStatuses.map((status) => (
            <button
              key={status}
              onClick={() => handleStatusChange(status)}
              className={`px-3 py-1.5 text-sm font-medium rounded-md border transition ${
                status === DELIVERABLE_STATUS.SUBMITTED
                  ? "bg-blue-600 text-white border-blue-600 hover:bg-blue-700"
                  : "bg-white text-neutral-700 border-neutral-300 hover:bg-neutral-50"
              }`}
            >
              {statusLabels[status] || status}
            </button>
          ))}
        </div>
      </div>

      {/* Upload section */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-neutral-900">
            Files
          </h2>
          {deliverable.status !== DELIVERABLE_STATUS.APPROVED && (
            <button
              onClick={() => setShowUploader((prev) => !prev)}
              className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-neutral-700 border border-neutral-300 rounded-md hover:bg-neutral-50 transition"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              {deliverable.currentVersion === 0 ? "Add file" : "Upload new version"}
            </button>
          )}
        </div>

        {showUploader && (
          <div className="mb-5 p-4 border border-neutral-200 rounded-lg bg-neutral-50">
            <FileUploader
              deliverable={deliverable}
              onSuccess={handleUploadSuccess}
            />
          </div>
        )}

        <VersionHistory versions={versions} loading={versionsLoading} />
      </div>

      {/* Revisions */}
      <div className="bg-white border border-neutral-200 rounded-lg p-6 mb-6">
        <h2 className="text-base font-semibold text-neutral-900 mb-4">
          Revision requests
        </h2>
        <RevisionHistory
          revisions={revisions}
          loading={revisionsLoading}
          onResolve={(revisionId) => dispatch(markRevisionResolvedThunk({ revisionId }))}
        />
      </div>

      {/* Status info box */}
      {deliverable.status === DELIVERABLE_STATUS.APPROVED && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-sm text-green-700 font-medium">
            This deliverable has been approved by the client.
          </p>
          <p className="text-xs text-green-600 mt-1">
            No further changes can be submitted.
          </p>
        </div>
      )}

      {deliverable.status === DELIVERABLE_STATUS.REVISION_REQUESTED && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-700 font-medium">
            Client has requested a revision.
          </p>
          <p className="text-xs text-red-600 mt-1">
            Upload a new version and resubmit when ready.
          </p>
        </div>
      )}

      {/* Share Link Modal */}
      {showShareModal && (
        <ShareLinkModal
          deliverable={deliverable}
          onClose={() => setShowShareModal(false)}
          onSuccess={() => {}}
        />
      )}
    </div>
  );
};

export default DeliverablePage;
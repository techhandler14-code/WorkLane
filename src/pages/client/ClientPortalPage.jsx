import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../services/firebase";
import { getVersions } from "../../services/versionService";
import StatusPill from "../../components/common/StatusPill";
import VersionHistory from "../../components/deliverable/VersionHistory";
import { formatDate } from "../../utils/formatDate";
import { DELIVERABLE_STATUS } from "../../constants";
import { collection, query, where, getDocs, updateDoc, serverTimestamp } from "firebase/firestore";

const ClientPortalPage = () => {
  const { shareToken } = useParams();
  const [deliverable, setDeliverable] = useState(null);
  const [versions, setVersions] = useState([]);
  const [revisionReason, setRevisionReason] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const loadDeliverable = async () => {
      try {
        const q = query(
          collection(db, "deliverables"),
          where("shareToken", "==", shareToken)
        );
        const snapshot = await getDocs(q);

        if (snapshot.empty) {
          setError("Link not found or has expired.");
          setLoading(false);
          return;
        }

        const doc = snapshot.docs[0];
        const data = doc.data();

        // Check expiry
        const expiryDate = data.tokenExpiresAt?.toDate?.() || new Date(data.tokenExpiresAt);
        if (new Date() > expiryDate) {
          setError("This link has expired.");
          setLoading(false);
          return;
        }

        setDeliverable({
          id: doc.id,
          ...data,
          createdAt: data.createdAt?.toDate().toISOString() || null,
          updatedAt: data.updatedAt?.toDate().toISOString() || null,
        });

        // Load versions
        const versionList = await getVersions(doc.id);
        setVersions(versionList);
      } catch (err) {
        console.error("ClientPortal load error:", err);
        setError("Failed to load deliverable.");
      } finally {
        setLoading(false);
      }
    };

    if (shareToken) loadDeliverable();
  }, [shareToken]);

  const handleApprove = async () => {
    setSubmitting(true);
    try {
      await updateDoc(doc(db, "deliverables", deliverable.id), {
        status: DELIVERABLE_STATUS.APPROVED,
        updatedAt: serverTimestamp(),
      });
      setDeliverable((prev) => ({ ...prev, status: DELIVERABLE_STATUS.APPROVED }));
      setMessage("Deliverable approved! ✓");
    } catch (err) {
      setError("Failed to approve. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleRequestRevision = async () => {
    if (!revisionReason.trim()) {
      setError("Please explain what needs to change.");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const { createRevisionRequest } = await import("../../services/revisionService");

      await createRevisionRequest({
        deliverableId: deliverable.id,
        versionNumber: deliverable.currentVersion,
        reason: revisionReason.trim(),
      });

      await updateDoc(doc(db, "deliverables", deliverable.id), {
        status: DELIVERABLE_STATUS.REVISION_REQUESTED,
        updatedAt: serverTimestamp(),
      });

      setDeliverable((prev) => ({
        ...prev,
        status: DELIVERABLE_STATUS.REVISION_REQUESTED,
      }));

      setRevisionReason("");
      setMessage("Revision request sent. ✓");
    } catch (err) {
      console.error("Revision error:", err);
      setError("Failed to request revision. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50">
        <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !deliverable) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50 px-4">
        <div className="w-full max-w-md text-center">
          <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
              stroke="#dc2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </div>
          <h1 className="text-lg font-semibold text-neutral-900 mb-2">
            {error}
          </h1>
          <p className="text-sm text-neutral-500">
            The link may have expired or been deleted. Contact your freelancer for a new link.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 py-6 px-3 sm:py-8 sm:px-4">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="bg-white border border-neutral-200 rounded-lg p-5 sm:p-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
            <div className="min-w-0">
              <h1 className="text-xl sm:text-2xl font-semibold text-neutral-900 wrap-break-word">
                {deliverable.name}
              </h1>
              <p className="text-sm text-neutral-500 mt-1">
                Shared {formatDate(deliverable.createdAt)}
              </p>
            </div>
            <div className="shrink-0">
              <StatusPill status={deliverable.status} />
            </div>
          </div>

          {deliverable.status === DELIVERABLE_STATUS.APPROVED && (
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm text-green-700 font-medium">
                You've approved this deliverable.
              </p>
            </div>
          )}

          {deliverable.status === DELIVERABLE_STATUS.REVISION_REQUESTED && (
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <p className="text-sm text-amber-700 font-medium">
                A revision has been requested. Check below for the latest version.
              </p>
            </div>
          )}
        </div>

        {/* Files */}
        <div className="bg-white border border-neutral-200 rounded-lg p-5 sm:p-6 mb-6">
          <h2 className="text-base font-semibold text-neutral-900 mb-4">
            Files
          </h2>
          <VersionHistory versions={versions} loading={false} />
        </div>

        {/* Actions */}
        {deliverable.status !== DELIVERABLE_STATUS.APPROVED && (
          <div className="bg-white border border-neutral-200 rounded-lg p-5 sm:p-6">
            <h2 className="text-base font-semibold text-neutral-900 mb-4">
              What do you think?
            </h2>

            {message && (
              <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-sm text-green-700">
                {message}
              </div>
            )}

            {error && !error.includes("Link not found") && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
                {error}
              </div>
            )}

            {deliverable.status === DELIVERABLE_STATUS.REVISION_REQUESTED ? (
              <div className="space-y-3">
                <button
                  onClick={handleApprove}
                  disabled={submitting}
                  className="w-full py-2.5 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700 transition disabled:opacity-50"
                >
                  {submitting ? "Approving..." : "Approve"}
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-neutral-600 mb-1.5">
                    If you'd like changes, describe them here
                  </label>
                  <textarea
                    value={revisionReason}
                    onChange={(e) => setRevisionReason(e.target.value)}
                    placeholder="e.g. Can you make the logo bigger? And change the blue to match our brand color..."
                    disabled={submitting}
                    className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-md bg-white text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition disabled:opacity-50"
                    rows="4"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-stretch gap-3">
                  <button
                    onClick={handleApprove}
                    disabled={submitting}
                    className="flex-1 py-2.5 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700 transition disabled:opacity-50"
                  >
                    {submitting ? "Approving..." : "Approve"}
                  </button>
                  <button
                    onClick={handleRequestRevision}
                    disabled={submitting || !revisionReason.trim()}
                    className="flex-1 py-2.5 text-sm font-medium text-white bg-orange-600 rounded-md hover:bg-orange-700 transition disabled:opacity-50"
                  >
                    {submitting ? "Requesting..." : "Request revision"}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientPortalPage;
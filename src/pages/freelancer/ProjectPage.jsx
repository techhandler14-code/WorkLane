import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchDeliverablesThunk, deleteDeliverableThunk } from "../../features/deliverables/deliverablesThunks";
import useDeliverables from "../../hooks/useDeliverables";
import AddDeliverableModal from "../../components/deliverable/AddDeliverableModal";
import StatusPill from "../../components/common/StatusPill";
import DeleteConfirmModal from "../../components/common/DeleteConfirmModal";
import { formatDate } from "../../utils/formatDate";

const ProjectPage = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showAddModal, setShowAddModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const projects = useSelector((state) => state.projects.projects);
  const project = projects.find((p) => p.id === projectId);
  const { deliverables, loading } = useDeliverables(projectId);

  useEffect(() => {
    if (projectId) {
      dispatch(fetchDeliverablesThunk(projectId));
    }
  }, [projectId, dispatch]);

const handleDeleteDeliverable = async () => {
  setDeleting(true);
  await dispatch(
    deleteDeliverableThunk({
      deliverableId: deleteTarget.id,
      projectId: deleteTarget.projectId,
    })
  );
  setDeleteTarget(null);
  setDeleting(false);
};

  if (!project) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8">

      {/* Header */}
      <div className="mb-6 md:mb-8">
        <div className="flex items-center gap-2 mb-4">
          <button
            onClick={() => navigate("/dashboard")}
            className="text-sm text-neutral-500 hover:text-neutral-700 transition"
          >
            Projects
          </button>
          <span className="text-neutral-300">/</span>
        </div>
        <h1 className="text-xl md:text-2xl font-semibold tracking-tight text-neutral-900">
          {project.name}
        </h1>
        <p className="text-sm text-neutral-500 mt-1">
          {project.clientName}
        </p>
      </div>

      {/* Deliverables Section */}
      <div className="bg-white border border-neutral-200 rounded-lg overflow-hidden">

        {/* Toolbar */}
        <div className="flex items-center justify-between px-4 md:px-6 py-4 border-b border-neutral-200">
          <h2 className="text-base font-semibold text-neutral-900">
            Deliverables
          </h2>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            <span className="hidden sm:inline">Add deliverable</span>
            <span className="sm:hidden">Add</span>
          </button>
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : deliverables.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-sm text-neutral-400">No deliverables yet</p>
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-neutral-50 border-b border-neutral-200">
                  <tr>
                    <th className="px-6 py-3 text-left font-medium text-neutral-600">Name</th>
                    <th className="px-6 py-3 text-left font-medium text-neutral-600">Status</th>
                    <th className="px-6 py-3 text-left font-medium text-neutral-600">Version</th>
                    <th className="px-6 py-3 text-left font-medium text-neutral-600">Created</th>
                    <th className="px-6 py-3 text-right font-medium text-neutral-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {deliverables.map((deliverable) => (
                    <tr
                      key={deliverable.id}
                      className="border-b border-neutral-200 hover:bg-neutral-50 transition"
                    >
                      <td
                        onClick={() => navigate(`/projects/${projectId}/deliverables/${deliverable.id}`)}
                        className="px-6 py-4 font-medium text-blue-600 hover:text-blue-700 cursor-pointer"
                      >
                        {deliverable.name}
                      </td>
                      <td className="px-6 py-4">
                        <StatusPill status={deliverable.status} />
                      </td>
                      <td className="px-6 py-4 text-neutral-600">
                        v{deliverable.currentVersion}
                      </td>
                      <td className="px-6 py-4 text-neutral-500">
                        {formatDate(deliverable.createdAt)}
                      </td>
                      <td className="px-6 py-4 text-right space-x-3">
                        <button
                          onClick={() => navigate(`/projects/${projectId}/deliverables/${deliverable.id}`)}
                          className="text-xs text-blue-600 hover:text-blue-700 font-medium transition"
                        >
                          Open
                        </button>
                        <button
                          onClick={() => setDeleteTarget(deliverable)}
                          className="text-xs text-red-600 hover:text-red-700 font-medium transition"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile card list */}
            <div className="md:hidden divide-y divide-neutral-200">
              {deliverables.map((deliverable) => (
                <div key={deliverable.id} className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="min-w-0 flex-1 mr-3">
                      <p
                        onClick={() => navigate(`/projects/${projectId}/deliverables/${deliverable.id}`)}
                        className="text-sm font-medium text-blue-600 mb-2 truncate"
                      >
                        {deliverable.name}
                      </p>
                      <StatusPill status={deliverable.status} />
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        onClick={() => navigate(`/projects/${projectId}/deliverables/${deliverable.id}`)}
                        className="text-xs text-blue-600 font-medium"
                      >
                        Open
                      </button>
                      <button
                        onClick={() => setDeleteTarget(deliverable)}
                        className="text-xs text-red-600 font-medium"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-neutral-400 mt-2">
                    v{deliverable.currentVersion} · {formatDate(deliverable.createdAt)}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Modals */}
      {showAddModal && (
        <AddDeliverableModal
          projectId={projectId}
          onClose={() => setShowAddModal(false)}
        />
      )}

      {deleteTarget && (
        <DeleteConfirmModal
          title="Delete deliverable?"
          message={`"${deleteTarget.name}" will be deleted permanently. This cannot be undone.`}
          onConfirm={handleDeleteDeliverable}
          onCancel={() => setDeleteTarget(null)}
          loading={deleting}
        />
      )}
    </div>
  );
};

export default ProjectPage;
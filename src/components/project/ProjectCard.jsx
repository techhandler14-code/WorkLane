import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { deleteProjectThunk } from "../../features/projects/projectsThunks";
import StatusPill from "../common/StatusPill";
import DeleteConfirmModal from "../common/DeleteConfirmModal";
import { formatDate } from "../../utils/formatDate";

const ProjectCard = ({ project }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    await dispatch(deleteProjectThunk(project.id));
    setShowDeleteModal(false);
    setDeleting(false);
  };

  return (
    <>
      <div className="bg-white border border-neutral-200 rounded-lg p-5 cursor-pointer hover:border-neutral-300 hover:shadow-sm transition group relative">
        
        {/* Delete button - appears on hover */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setShowDeleteModal(true);
          }}
          className="absolute top-4 right-4 text-neutral-400 hover:text-red-600 transition opacity-0 group-hover:opacity-100"
          title="Delete project"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            <line x1="10" y1="11" x2="10" y2="17" />
            <line x1="14" y1="11" x2="14" y2="17" />
          </svg>
        </button>

        {/* Card content - clickable to open project */}
        <div onClick={() => navigate(`/projects/${project.id}`)}>
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-neutral-900 truncate group-hover:text-blue-600 transition">
                {project.name}
              </h3>
              <p className="text-xs text-neutral-500 mt-0.5">
                {project.clientName}
              </p>
            </div>
            <StatusPill status={project.status} />
          </div>

          {/* Divider */}
          <div className="border-t border-neutral-100 my-3" />

          {/* Meta */}
          <div className="flex items-center justify-between text-xs text-neutral-400 gap-2">
            <span>
              {project.deliverableCount}{" "}
              {project.deliverableCount === 1 ? "deliverable" : "deliverables"}
            </span>
            <span>{formatDate(project.createdAt)}</span>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <DeleteConfirmModal
          title="Delete project?"
          message="This will delete the project and all its deliverables. This cannot be undone."
          onConfirm={handleDelete}
          onCancel={() => setShowDeleteModal(false)}
          loading={deleting}
        />
      )}
    </>
  );
};

export default ProjectCard;
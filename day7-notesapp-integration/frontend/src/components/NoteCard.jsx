import React from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";

const NoteCard = ({
  title = "Untitled Note",
  description = "No description provided for this note yet.",
  date = "Just now",
  onDelete,
  onEdit,
}) => {
  return (
    <div className="group relative flex flex-col justify-between bg-zinc-900/80 hover:bg-zinc-900 border border-zinc-800/80 hover:border-zinc-700/80 rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:shadow-xl hover:shadow-black/40 hover:-translate-y-1 backdrop-blur-xl">
      {/* Top accent bar */}
      <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div>
        {/* Header: Title and Date */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="text-lg font-semibold text-white tracking-tight line-clamp-1 group-hover:text-indigo-400 transition-colors">
            {title}
          </h3>
          <span className="text-[11px] font-medium text-zinc-500 bg-zinc-800/60 px-2.5 py-1 rounded-full whitespace-nowrap border border-zinc-700/40">
            {date}
          </span>
        </div>

        {/* Description */}
        <p className="text-sm text-zinc-400 leading-relaxed line-clamp-3 mb-5">
          {description}
        </p>
      </div>

      {/* Footer Actions */}
      <div className="flex items-center justify-end gap-2 pt-3 border-t border-zinc-800/60">
        {/* Edit Button */}
        <button
          type="button"
          onClick={onEdit}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white bg-zinc-800/50 hover:bg-zinc-800 rounded-lg border border-zinc-700/50 transition-all cursor-pointer"
        >
          <FiEdit2 className="text-xs" />
          <span>Edit</span>
        </button>

        {/* Delete Button */}
        <button
          type="button"
          onClick={onDelete}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-rose-400 hover:text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 rounded-lg border border-rose-500/20 transition-all cursor-pointer"
        >
          <FiTrash2 className="text-xs" />
          <span>Delete</span>
        </button>
      </div>
    </div>
  );
};

export default NoteCard;

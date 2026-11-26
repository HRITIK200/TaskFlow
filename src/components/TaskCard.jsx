import { Pencil, Trash2 } from "lucide-react";

function TaskCard({
  task,
  onEdit,
  onDelete,
  onStatusChange,
}) {
  const statusColors = {
    "To Do": "bg-amber-100 text-amber-700",
    "In Progress": "bg-blue-100 text-blue-700",
    Completed: "bg-green-100 text-green-700",
  };

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">

      <div className="flex items-start justify-between gap-3">
        <h3 className="font-semibold text-slate-800">
          {task.title}
        </h3>

        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            statusColors[task.status]
          }`}
        >
          {task.status}
        </span>
      </div>

      <p className="mt-3 text-sm text-slate-500">
        {task.description || "No description provided."}
      </p>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">

        <select
          value={task.status}
          onChange={(event) =>
            onStatusChange(task.id, event.target.value)
          }
          aria-label={`Change status of ${task.title}`}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <div className="flex gap-2">
          <button
            onClick={() => onEdit(task)}
            aria-label={`Edit ${task.title}`}
            className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
          >
            <Pencil size={17} />
          </button>

          <button
            onClick={() => onDelete(task.id)}
            aria-label={`Delete ${task.title}`}
            className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
          >
            <Trash2 size={17} />
          </button>
        </div>

      </div>
    </article>
  );
}

export default TaskCard;
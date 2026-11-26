import { Search, X } from "lucide-react";

function TaskFilters({
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  sortBy,
  setSortBy,
}) {
  function clearFilters() {
    setSearch("");
    setStatusFilter("All");
    setSortBy("newest");
  }

  return (
    <div className="flex flex-col gap-3 lg:flex-row">

      <div className="flex flex-1 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3">
        <Search size={18} className="text-slate-400" />

        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="w-full py-3 text-sm outline-none"
        />
      </div>

      <select
        value={statusFilter}
        onChange={(event) =>
          setStatusFilter(event.target.value)
        }
        className="rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm"
      >
        <option value="All">All Statuses</option>
        <option value="To Do">To Do</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>

      <select
        value={sortBy}
        onChange={(event) => setSortBy(event.target.value)}
        className="rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm"
      >
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
        <option value="title-asc">Title A-Z</option>
        <option value="title-desc">Title Z-A</option>
      </select>

      <button
        type="button"
        onClick={clearFilters}
        className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm hover:bg-slate-50"
      >
        <X size={16} />
        Clear
      </button>

    </div>
  );
}

export default TaskFilters;
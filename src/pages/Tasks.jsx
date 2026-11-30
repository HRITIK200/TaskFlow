
import { useEffect, useMemo, useState } from "react";
import { ListTodo } from "lucide-react";

import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import TaskFilters from "../components/TaskFilters";

import useTasks from "../hooks/useTasks";
import useTaskMutations from "../hooks/useTaskMutations";

function Tasks() {
  // FETCH TASKS
  const {
    data: tasks = [],
    isPending,   //no successful data is available yet
    isError,     //the query encountered an error
    error,       //contains the error information
    isFetching,  //a fetch request is currently running
    refetch,     //manually triggers another fetch request to update the data
  } = useTasks();

  // MUTATIONS
  const {
    createMutation,
    updateMutation,
    deleteMutation,
  } = useTaskMutations();

  // LOCAL UI STATE
  const [editingTask, setEditingTask] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest");

  const [currentPage, setCurrentPage] = useState(1);
  const tasksPerPage = 5;

  // CREATE AND UPDATE
  async function handleSaveTask(values) {
    try {
      if (editingTask) {
        await updateMutation.mutateAsync({
          id: editingTask.id,
          ...values,
        });

        setEditingTask(null);
      } else {
        await createMutation.mutateAsync({
          id: crypto.randomUUID(),
          ...values,
          createdAt: Date.now(),
        });
      }

      setCurrentPage(1);
    } catch (error) {
      console.error("Unable to save task:", error);
      throw error;
    }
  }

  // EDIT
  function handleEditTask(task) {
    setEditingTask(task);
  }

  // DELETE
  async function handleDeleteTask(taskId) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      await deleteMutation.mutateAsync(taskId);

      if (editingTask?.id === taskId) {
        setEditingTask(null);
      }
    } catch (error) {
      console.error("Unable to delete task:", error);
    }
  }

  // UPDATE STATUS
  async function handleStatusChange(taskId, newStatus) {
    const selectedTask = tasks.find(
      (task) => task.id === taskId
    );

    if (!selectedTask) return;

    try {
      await updateMutation.mutateAsync({
        ...selectedTask,
        status: newStatus,
      });
    } catch (error) {
      console.error("Unable to update task status:", error);
    }
  }

  // RESET PAGINATION WHEN FILTERS CHANGE
  useEffect(() => {
    setCurrentPage(1);
  }, [search, statusFilter, sortBy]);

  // SEARCH, FILTER AND SORT
  const filteredAndSortedTasks = useMemo(() => {
    let result = [...tasks];

    if (search.trim()) {
      const searchText = search.toLowerCase().trim();

      result = result.filter(
        (task) =>
          task.title.toLowerCase().includes(searchText) ||
          task.description.toLowerCase().includes(searchText)
      );
    }

    if (statusFilter !== "All") {
      result = result.filter(
        (task) => task.status === statusFilter
      );
    }

    switch (sortBy) {
      case "oldest":
        result.sort((a, b) => a.createdAt - b.createdAt);
        break;

      case "title-asc":
        result.sort((a, b) =>
          a.title.localeCompare(b.title)
        );
        break;

      case "title-desc":
        result.sort((a, b) =>
          b.title.localeCompare(a.title)
        );
        break;

      case "newest":
      default:
        result.sort((a, b) => b.createdAt - a.createdAt);
    }

    return result;
  }, [tasks, search, statusFilter, sortBy]);

  // PAGINATION
  const totalPages = Math.ceil(
    filteredAndSortedTasks.length / tasksPerPage
  );

  useEffect(() => {
    if (totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);

  const startIndex = (currentPage - 1) * tasksPerPage;

  const currentTasks = filteredAndSortedTasks.slice(
    startIndex,
    startIndex + tasksPerPage
  );

  // LOADING STATE
  if (isPending) {
    return (
      <div className="p-8 text-center">
        Loading tasks...
      </div>
    );
  }

  // ERROR STATE
  if (isError) {
    return (
      <div className="rounded-xl bg-red-50 p-6 text-red-700">
        <p>Unable to load tasks: {error.message}</p>

        <button
          onClick={() => refetch()}
          className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl">

      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            My Tasks
          </h1>

          <p className="mt-2 text-slate-500">
            Manage and track your work.
          </p>
        </div>

        {isFetching && (
          <span className="text-sm text-blue-600">
            Refreshing...
          </span>
        )}
      </div>

      <TaskForm
        onSubmit={handleSaveTask}
        editingTask={editingTask}
        onCancel={() => setEditingTask(null)}
      />

      <TaskFilters
        search={search}
        setSearch={setSearch}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      <div className="my-6 flex justify-between">
        <h2 className="text-xl font-semibold">
          All Tasks
        </h2>

        <span className="text-sm text-slate-500">
          {filteredAndSortedTasks.length} tasks found
        </span>
      </div>

      {currentTasks.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-100">
            <ListTodo className="text-blue-600" size={26} />
          </div>

          <h3 className="mt-4 text-lg font-semibold text-slate-900">
            No tasks found
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Try adjusting your search or filter to find what you're looking for.
          </p>
        </div>
      ) : (
        <TaskList
          tasks={currentTasks}
          onEdit={handleEditTask}
          onDelete={handleDeleteTask}
          onStatusChange={handleStatusChange}
        />
      )}

      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-5">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(page => page - 1)}
            className="rounded-lg border px-4 py-2 disabled:opacity-40"
          >
            Previous
          </button>

          <span>
            Page {currentPage} of {totalPages}
          </span>

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(page => page + 1)}
            className="rounded-lg border px-4 py-2 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}

    </div>
  );
}

export default Tasks;

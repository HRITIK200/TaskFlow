
import { useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";

import {
  CheckSquare,
  Clock,
  ListTodo,
  TrendingUp,
} from "lucide-react";

import StatCard from "../components/StatCard";
import { getTasks } from "../services/taskApi";

function Dashboard() {
  const {
    data: tasks = [],
    isPending,
    isError,
  } = useQuery({
    queryKey: ["tasks"],
    queryFn: getTasks,
  });

  // Read the same Redux store only if you need other client state.
  // Task data is now managed by TanStack Query.

  if (isPending) {
    return <p>Loading dashboard...</p>;
  }

  if (isError) {
    return <p>Unable to load dashboard tasks.</p>;
  }

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "To Do"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const stats = [
    {
      title: "Total Tasks",
      value: totalTasks,
      description: "All your tasks",
      icon: ListTodo,
    },
    {
      title: "Completed",
      value: completedTasks,
      description: "Successfully finished",
      icon: CheckSquare,
    },
    {
      title: "Pending",
      value: pendingTasks,
      description: "Waiting to start",
      icon: Clock,
    },
    {
      title: "In Progress",
      value: inProgressTasks,
      description: "Currently working",
      icon: TrendingUp,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl">

      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
          Dashboard
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Here's an overview of your work.
        </p>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard
            key={stat.title}
            {...stat}
          />
        ))}
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

        <h3 className="mb-5 text-lg font-semibold">
          Recent Tasks
        </h3>

        {tasks.length === 0 ? (
          <p className="text-sm text-slate-500">
            No tasks available yet.
          </p>
        ) : (
          <div className="space-y-3">
            {tasks
              .slice()
              .sort((a, b) => b.createdAt - a.createdAt)
              .slice(0, 5)
              .map((task) => (
                <div
                  key={task.id}
                  className="flex flex-col justify-between gap-3 rounded-lg border border-slate-100 p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <h4 className="font-medium text-slate-800">
                      {task.title}
                    </h4>

                    <p className="mt-1 text-xs text-slate-500">
                      {task.description}
                    </p>
                  </div>

                  <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                    {task.status}
                  </span>
                </div>
              ))}
          </div>
        )}

      </section>
    </div>
  );
}

export default Dashboard;


import { useQuery } from "@tanstack/react-query";
import { getTasks } from "../services/taskApi";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  Clock3,
  ListTodo,
  ArrowRight,
} from "lucide-react";

function Dashboard() {
  const {
    data: tasks = [],
    isPending,
    isError,
  } = useQuery({
    queryKey: ["tasks"],
    queryFn: getTasks,
  });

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
      icon: ListTodo,
      color: "bg-blue-100 text-blue-700",
    },
    {
      title: "Completed",
      value: completedTasks,
      icon: CheckCircle2,
      color: "bg-green-100 text-green-700",
    },
    {
      title: "In Progress",
      value: inProgressTasks,
      icon: Clock3,
      color: "bg-amber-100 text-amber-700",
    },
    {
      title: "To Do",
      value: pendingTasks,
      icon: Clock3,
      color: "bg-purple-100 text-purple-700",
    },
  ];

  if (isPending) {
    return <p className="text-slate-500">Loading dashboard...</p>;
  }

  if (isError) {
    return (
      <div className="rounded-xl bg-red-50 p-5 text-red-700">
        Unable to load dashboard data. Please try again.
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Dashboard
        </h1>

        <p className="mt-2 text-slate-500">
          Here's an overview of your productivity.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {stat.title}
                </p>

                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={21} />
                </div>
              </div>

              <p className="mt-5 text-3xl font-bold text-slate-900">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              Recent Tasks
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Your latest task activity
            </p>
          </div>

          <Link
            to="/tasks"
            className="flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            View all <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-6 space-y-3">
          {tasks.length === 0 ? (
            <p className="py-8 text-center text-slate-500">
              No tasks yet. Create your first task.
            </p>
          ) : (
            [...tasks]
              .sort((a, b) => b.createdAt - a.createdAt)
              .slice(0, 5)
              .map((task) => (
                <div
                  key={task.id}
                  className="flex flex-col justify-between gap-3 rounded-xl bg-slate-50 p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="font-medium text-slate-900">
                      {task.title}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {task.description}
                    </p>
                  </div>

                  <span className="w-fit rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                    {task.status}
                  </span>
                </div>
              ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

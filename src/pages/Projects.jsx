
import useCounter from "../hooks/useCounter";

function Projects() {
  const {
    count,
    increment,
    decrement,
    reset,
  } = useCounter(0);

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">Counter Demo</h1>

      <p className="text-xl">Count: {count}</p>

      <div className="flex gap-3">
        <button
          onClick={increment}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white"
        >
          Increase
        </button>

        <button
          onClick={decrement}
          className="rounded-lg bg-red-600 px-4 py-2 text-white"
        >
          Decrease
        </button>

        <button
          onClick={reset}
          className="rounded-lg bg-slate-600 px-4 py-2 text-white"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Projects;


import { useQuery } from "@tanstack/react-query";

import { getTasks } from "../services/taskApi";

function useTasks() {
  return useQuery({
    queryKey: ["tasks"],
    queryFn: getTasks,
  });
}

export default useTasks;

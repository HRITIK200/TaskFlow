
import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  createTask,
  updateTask,
  deleteTask,
} from "../services/taskApi";

function useTaskMutations() {
  const queryClient = useQueryClient();

  // CREATE TASK
  const createMutation = useMutation({
    mutationFn: createTask,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["tasks"],
      });
    },
  });

  // UPDATE TASK
  const updateMutation = useMutation({
    mutationFn: updateTask,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["tasks"],
      });
    },
  });

  // DELETE TASK
  const deleteMutation = useMutation({
    mutationFn: deleteTask,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["tasks"],
      });
    },
  });

  return {
    createMutation,
    updateMutation,
    deleteMutation,
  };
}

export default useTaskMutations;

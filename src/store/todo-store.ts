import type { Todo } from "@/types/todo";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type TodoStore = {
  todos: Todo[];
  setTodos: (todos: Todo[]) => void;
};

export const useTodoStore = create<TodoStore>()(
  persist(
    set => ({
      todos: [],
      setTodos: todos => {
        set({ todos });
      },
    }),
    {
      name: "todos",
    },
  ),
);

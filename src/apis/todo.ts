import type { Todo } from "@/types/todo";
import { http } from "./http";

type TodosData = {
  todos: Todo[];
  total: number;
  skip: number;
  limit: number;
};

export function getTodos() {
  return http.get<TodosData>("/todos", { params: { limit: 0 } });
}

export function addTodo(data: { todo: string; completed: boolean; userId: number }) {
  return http.post<Todo>("/todos/add", data);
}

type ChangeTodoData = {
  todoId: number;
  params: { completed: boolean };
};

export function changeTodo(data: ChangeTodoData) {
  return http.patch<Todo>(`/todos/${data.todoId}`, { params: data.params });
}

export function deleteTodo(todoId: number) {
  return http.delete<Todo>(`/todos/${todoId}`);
}

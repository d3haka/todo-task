import { changeTodo, deleteTodo } from "@/apis/todo";
import { AnimatedButton } from "@/components/animated-button";
import { Checkbox } from "@/components/ui/checkbox";
import { useTodos } from "@/hooks/queries/todo";
import { useTodoStore } from "@/store/todo-store";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useState, type FC } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog.tsx";
import { Reorder } from "motion/react";

const Home: FC = () => {
  const { data } = useTodos();
  const todosApi = data.data.todos;
  const { todos, setTodos } = useTodoStore();

  useEffect(() => {
    if (todos.length === 0) setTodos(todosApi);
  }, []);

  const { mutate, isPending } = useMutation({
    mutationFn: changeTodo,
    onSuccess: res => {
      const currentTodo = res.data;
      const filteredTodos = todos.filter(t => t.id !== currentTodo.id);
      const isCurrentTodoCompleted = todos.find(t => t.id === currentTodo.id)?.completed!;
      setTodos([
        {
          id: currentTodo.id,
          todo: currentTodo.todo,
          userId: currentTodo.userId,
          completed: !isCurrentTodoCompleted,
        },
        ...filteredTodos,
      ]);
    },
  });

  const { mutate: deleteMutate } = useMutation({
    mutationFn: deleteTodo,
    onSuccess: res => {
      const currentTodo = res.data;
      const filteredTodos = todos.filter(t => t.id !== currentTodo.id);
      setTodos(filteredTodos);
    },
  });

  return (
    <>
      <div className="grid grid-cols-1 gap-2 overflow-x-hidden pt-3">
        <Reorder.Group axis="y" values={todos} onReorder={setTodos}>
          {todos.map(todo => (
            <Reorder.Item key={todo.id} value={todo}>
              <div className="flex flex-col gap-3 rounded-lg border p-3 shadow">
                <div>
                  <span className="font-bold">Todo: </span>
                  {todo.todo}
                </div>
                <div>
                  <span className="font-bold">User Id: </span>
                  {todo.userId}
                </div>
                <div>
                  <span className="font-bold">Is Completed: </span>
                  <Checkbox
                    className="cursor-pointer"
                    checked={todo.completed}
                    onClick={() => {
                      const isTodoFromServer = todosApi.find(t => t.id === todo.id);
                      if (isTodoFromServer)
                        mutate({ todoId: todo.id, params: { completed: !todo.completed } });
                      else {
                        const filteredTodos = todos.filter(
                          t => t.id !== todo.id || t.todo !== todo.todo,
                        );
                        setTodos([
                          { ...todo, completed: !todo.completed },
                          ...filteredTodos,
                        ]);
                      }
                    }}
                    disabled={isPending}
                  />
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <AnimatedButton
                      variant="destructive"
                      size="sm"
                      className="w-48 bg-red-400"
                    >
                      Delete Todo
                    </AnimatedButton>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-106.25">
                    <DialogHeader>
                      <DialogTitle>Do you want to delete this todo?</DialogTitle>
                      <DialogDescription></DialogDescription>
                    </DialogHeader>

                    <DialogFooter>
                      <DialogClose asChild>
                        <AnimatedButton variant="outline">Cancel</AnimatedButton>
                      </DialogClose>
                      <DialogClose asChild>
                        <AnimatedButton
                          disabled={isPending}
                          onClick={() => {
                            const isTodoFromServer = todosApi.find(t => t.id === todo.id);
                            if (isTodoFromServer) deleteMutate(todo.id);
                            else {
                              const filteredTodos = todos.filter(
                                t => t.id !== todo.id || t.todo !== todo.todo,
                              );
                              setTodos(filteredTodos);
                            }
                          }}
                        >
                          Yes
                        </AnimatedButton>
                      </DialogClose>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </Reorder.Item>
          ))}
        </Reorder.Group>
      </div>
    </>
  );
};

export default Home;

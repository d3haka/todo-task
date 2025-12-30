import { useState, type FC } from "react";
import { AnimatedButton } from "./animated-button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { addTodo } from "@/apis/todo";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { useTodoStore } from "@/store/todo-store";

interface TodoFormInputs {
  todo: string;
  userId: number;
}

export const Header: FC = () => {
  const [isTodoCompleted, setIsTodoCompleted] = useState(false);
  const { todos, setTodos } = useTodoStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TodoFormInputs>();

  const { mutate, isPending } = useMutation({
    mutationFn: addTodo,
    onSuccess: res => {
      setIsModalOpen(false);
      setTodos([res.data, ...todos]);
    },
    onError: () => setIsModalOpen(false),
  });

  const onSubmit = (data: TodoFormInputs) => {
    mutate({
      todo: data.todo,
      completed: isTodoCompleted,
      userId: data.userId,
    });
  };

  return (
    <>
      <header className="flex w-full items-center justify-between border border-slate-400 px-[10%] py-7 text-3xl font-bold">
        Todos
        <Dialog open={isModalOpen}>
          <form onSubmit={handleSubmit(onSubmit)} id="todo-form">
            <DialogTrigger asChild>
              <AnimatedButton onClick={() => setIsModalOpen(true)}>Add Todo</AnimatedButton>
            </DialogTrigger>
            <DialogContent className="sm:max-w-106.25">
              <DialogHeader>
                <DialogTitle>Add New Todo</DialogTitle>
                <DialogDescription></DialogDescription>
              </DialogHeader>
              <div className="grid gap-4">
                <div className="grid gap-3">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    {...register("todo", { required: "Title is required" })}
                    placeholder="Enter todo title"
                  />
                  {errors.todo && (
                    <p className="text-sm text-red-500">{errors.todo.message}</p>
                  )}
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="user-id">User Id</Label>
                  <Input
                    id="user-id"
                    {...register("userId", { required: "User ID is required" })}
                    type="number"
                  />
                  {errors.userId && (
                    <p className="text-sm text-red-500">{errors.userId.message}</p>
                  )}
                </div>
                <div className="grid gap-3">
                  <Select
                    onValueChange={val => setIsTodoCompleted(val === "yes" ? true : false)}
                    defaultValue="no"
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="is completed" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="yes">Yes</SelectItem>
                        <SelectItem value="no">No</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <AnimatedButton variant="outline" onClick={() => setIsModalOpen(false)}>
                    Cancel
                  </AnimatedButton>
                </DialogClose>
                <AnimatedButton type="submit" form="todo-form" disabled={isPending}>
                  Save changes
                </AnimatedButton>
              </DialogFooter>
            </DialogContent>
          </form>
        </Dialog>
      </header>
    </>
  );
};

import { useSuspenseQuery, type UseQueryOptions } from "@tanstack/react-query";
import { getTodos } from "../../apis/todo";

export const useTodos = (
  options?: Omit<
    UseQueryOptions<Awaited<ReturnType<typeof getTodos>>>,
    "queryKey" | "queryFn"
  >,
) =>
  useSuspenseQuery({
    queryKey: ["todos"],
    queryFn: getTodos,
    ...options,
  });

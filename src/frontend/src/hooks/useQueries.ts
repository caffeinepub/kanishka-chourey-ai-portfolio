import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ChatMessage, Contact } from "../backend.d";
import { useActor } from "./useActor";

export function useGetAllChats() {
  const { actor, isFetching } = useActor();
  return useQuery<ChatMessage[]>({
    queryKey: ["chats"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllChats();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddChat() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (userMessage: string) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addChat(userMessage);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["chats"] });
    },
  });
}

export function useAddContact() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      name,
      email,
      message,
    }: { name: string; email: string; message: string }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addContact(name, email, message);
    },
  });
}

export type { ChatMessage, Contact };

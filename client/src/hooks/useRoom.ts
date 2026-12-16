import { getErrorMessage } from "@/lib/api";
import { CreateRoomDto, UpdateRoomDto } from "@/schemas/room.schema";
import { roomService } from "@/services/room.service";
import { AddMemberDto } from "@/types/room.type";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function useRooms() {
  return useQuery({
    queryFn: () => roomService.getAll(),
    queryKey: ["rooms"],
  });
}
export function useRoom(id: string) {
  return useQuery({
    queryFn: () => roomService.getById(id),
    queryKey: ["rooms", id],
    enabled: Boolean(id),
  });
}

export function useCreateRoom() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (dto: CreateRoomDto) => roomService.create(dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["rooms"] });
      toast.success("Room created successfully");
    },
    onError: (err) => {
      toast.error(getErrorMessage(err, "Failed to create room"));
    },
  });
}

export function useUpdateRoom() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: UpdateRoomDto }) =>
      roomService.update(id, dto),
    onSuccess: (_data, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["rooms"] });
      queryClient.invalidateQueries({ queryKey: ["rooms", id] });
      toast.success("Room updated successfully");
    },
    onError: (err) => {
      toast.error(getErrorMessage(err, "Failed to update room"));
    },
  });
}

export function useDeleteRoom() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => roomService.delete(id),
    onSuccess: (_data, id) => {
      queryClient.invalidateQueries({ queryKey: ["rooms"] });
      queryClient.removeQueries({ queryKey: ["rooms", id] });
      toast.success("Room deleted successfully");
    },
    onError: (err) => {
      toast.error(getErrorMessage(err, "Failed to delete room"));
    },
  });
}

export function useAddMember() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ roomId, dto }: { roomId: string; dto: AddMemberDto }) =>
      roomService.addMember(roomId, dto),
    onSuccess: (updatedRoom, { roomId }) => {
      queryClient.setQueryData(["rooms", roomId], updatedRoom);
      queryClient.invalidateQueries({ queryKey: ["rooms"] });
      toast.success("Member added to room");
    },
    onError: (err) => {
      toast.error(getErrorMessage(err, "Failed to add member"));
    },
  });
}

export function useRemoveMember() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      roomId,
      memberUserId,
    }: {
      roomId: string;
      memberUserId: string;
    }) => roomService.removeMember(roomId, memberUserId),
    onSuccess: (updatedRoom, { roomId }) => {
      queryClient.setQueryData(["rooms", roomId], updatedRoom);
      queryClient.invalidateQueries({ queryKey: ["rooms"] });
      toast.success("Member removed from room");
    },
    onError: (err) => {
      toast.error(getErrorMessage(err, "Failed to remove member"));
    },
  });
}

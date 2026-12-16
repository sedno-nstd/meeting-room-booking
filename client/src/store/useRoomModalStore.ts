import { create } from "zustand";
import { Room } from "@/types/room.type";

interface RoomModalState {
  isOpen: boolean;
  editingRoom: Room | null;
  openCreate: () => void;
  openEdit: (room: Room) => void;
  close: () => void;
}

export const useRoomModalStore = create<RoomModalState>((set) => ({
  isOpen: false,
  editingRoom: null,
  openCreate: () => set({ isOpen: true, editingRoom: null }),
  openEdit: (room) => set({ isOpen: true, editingRoom: room }),
  close: () => set({ isOpen: false, editingRoom: null }),
}));

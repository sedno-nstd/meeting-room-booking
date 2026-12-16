import { api } from "@/lib/api";
import { CreateRoomDto, UpdateRoomDto } from "@/schemas/room.schema";
import { AddMemberDto, Room } from "@/types/room.type";

export class RoomService {
  async getAll() {
    const { data } = await api.get<Room[]>("/rooms");

    return data;
  }
  async getById(id: string) {
    const { data } = await api.get<Room>(`/rooms/${id}`);

    return data;
  }
  async create(dto: CreateRoomDto) {
    const { data } = await api.post<Room>("/rooms", dto);

    return data;
  }
  async update(id: string, dto: UpdateRoomDto) {
    const { data } = await api.patch<Room>(`/rooms/${id}`, dto);

    return data;
  }
  async delete(id: string) {
    const { data } = await api.delete<{ deleted: boolean }>(`/rooms/${id}`);

    return data;
  }
  async addMember(roomId: string, dto: AddMemberDto) {
    const { data } = await api.post<Room>(`/rooms/${roomId}/members`, dto);
    return data;
  }
  async removeMember(roomId: string, memberUserId: string) {
    const { data } = await api.delete<Room>(
      `/rooms/${roomId}/members/${memberUserId}`,
    );
    return data;
  }
}

export const roomService = new RoomService();

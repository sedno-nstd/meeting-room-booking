import { User } from "./auth.type";

export type RoomRole = "ADMIN" | "USER";

export interface RoomMember {
  id: string;
  roomId: string;
  userId: string;

  user: User;
  role: RoomRole;

  createdAt: string;
}

export interface Room {
  id: string;

  name: string;
  description: string;

  myRole: RoomRole;
  members: RoomMember[];

  createdAt: string;
  updatedAt: string;
}

export interface AddMemberDto {
  email: string;
  role: RoomRole;
}

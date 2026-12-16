import { User } from "./auth.type";
import { Room } from "./room.type";

export interface Booking {
  id: string;
  description: string;

  roomId: string;
  creatorId: string;

  startTime: string;
  endTime: string;

  room?: Room;
  creator: User;

  participants: User[];

  createdAt: string;
  updatedAt: string;
}

export interface CreateBookingPayload {
  roomId: string;
  description: string;
  startTime: string;
  endTime: string;
}

export interface UpdateBookingPayload {
  description?: string;
  startTime?: string;
  endTime?: string;
}

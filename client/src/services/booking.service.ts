import { api } from "@/lib/api";

import {
  Booking,
  CreateBookingPayload,
  UpdateBookingPayload,
} from "@/types/booking.type";

export class BookingService {
  async getByRoom(roomId: string): Promise<Booking[]> {
    const { data } = await api.get<Booking[]>(`/bookings/room/${roomId}`);
    return data;
  }
  async create(dto: CreateBookingPayload) {
    const { data } = await api.post<Booking>("/bookings", dto);

    return data;
  }

  async update(bookingId: string, dto: UpdateBookingPayload) {
    const { data } = await api.patch<Booking>(`/bookings/${bookingId}`, dto);

    return data;
  }

  async delete(bookingId: string) {
    const { data } = await api.delete<{ deleted: boolean }>(
      `/bookings/${bookingId}`,
    );

    return data;
  }

  async join(bookingId: string): Promise<Booking> {
    const { data } = await api.post<Booking>(`/bookings/${bookingId}/join`);
    return data;
  }

  async leave(bookingId: string): Promise<Booking> {
    const { data } = await api.post<Booking>(`/bookings/${bookingId}/leave`);
    return data;
  }
}

export const bookingService = new BookingService();

import { getErrorMessage } from "@/lib/api";
import { bookingService } from "@/services/booking.service";
import {
  CreateBookingPayload,
  UpdateBookingPayload,
} from "@/types/booking.type";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function useRoomBookings(roomId: string) {
  return useQuery({
    queryKey: ["bookings", roomId],
    queryFn: () => bookingService.getByRoom(roomId),
    enabled: Boolean(roomId),
  });
}

export function useCreateBooking() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (dto: CreateBookingPayload) => bookingService.create(dto),
    onSuccess: (_data, dto) => {
      queryClient.invalidateQueries({ queryKey: ["bookings", dto.roomId] });
      toast.success("Room booked successfully");
    },
    onError: (err) => {
      toast.error(getErrorMessage(err, "Failed to book room"));
    },
  });
}

export function useUpdateBooking() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      bookingId,
      dto,
    }: {
      bookingId: string;
      roomId: string;
      dto: UpdateBookingPayload;
    }) => bookingService.update(bookingId, dto),
    onSuccess: (_data, { roomId }) => {
      queryClient.invalidateQueries({ queryKey: ["bookings", roomId] });
      toast.success("Booking updated");
    },
    onError: (err) => {
      toast.error(getErrorMessage(err, "Failed to update booking"));
    },
  });
}

export function useDeleteBooking() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ bookingId }: { bookingId: string; roomId: string }) =>
      bookingService.delete(bookingId),
    onSuccess: (_data, { roomId }) => {
      queryClient.invalidateQueries({ queryKey: ["bookings", roomId] });
      toast.success("Booking cancelled");
    },
    onError: (err) => {
      toast.error(getErrorMessage(err, "Failed to cancel booking"));
    },
  });
}

export function useJoinBooking() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ bookingId }: { bookingId: string; roomId: string }) =>
      bookingService.join(bookingId),
    onSuccess: (_data, { roomId }) => {
      queryClient.invalidateQueries({ queryKey: ["bookings", roomId] });
      toast.success("You joined the meeting");
    },
    onError: (err) => {
      toast.error(getErrorMessage(err, "Failed to join booking"));
    },
  });
}

export function useLeaveBooking() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ bookingId }: { bookingId: string; roomId: string }) =>
      bookingService.leave(bookingId),
    onSuccess: (_data, { roomId }) => {
      queryClient.invalidateQueries({ queryKey: ["bookings", roomId] });
      toast.success("You left the meeting");
    },
    onError: (err) => {
      toast.error(getErrorMessage(err, "Failed to leave booking"));
    },
  });
}

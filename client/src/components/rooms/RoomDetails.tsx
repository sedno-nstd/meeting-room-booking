"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import { ArrowBackRounded } from "@mui/icons-material";
import { useDeleteRoom, useRoom } from "@/hooks/useRoom";
import {
  useDeleteBooking,
  useJoinBooking,
  useLeaveBooking,
  useRoomBookings,
} from "@/hooks/useBooking";
import { useAuthStore } from "@/store/auth.store";
import { ROUTES } from "@/lib/routes";
import { Booking } from "@/types/booking.type";
import { BookingModal } from "@/components/bookings/BookingModal";
import { RoomHeader } from "@/components/rooms/RoomHeader";
import { RoomSchedule } from "@/components/rooms/RoomSchedule";
import { RoomMembersPanel } from "@/components/rooms/RoomMembersPanel";
import { RoomModal } from "@/components/rooms/RoomModal";

interface RoomDetailsProps {
  roomId: string;
}

interface BookingModalState {
  key: number;
  open: boolean;
  booking: Booking | null;
}

export function RoomDetails({ roomId }: RoomDetailsProps) {
  const router = useRouter();
  const currentUser = useAuthStore((s) => s.user);

  const {
    data: room,
    isLoading: roomLoading,
    isError: roomError,
  } = useRoom(roomId);

  const {
    data: bookings = [],
    isLoading: bookingsLoading,
    isError: bookingsError,
  } = useRoomBookings(roomId);

  const deleteRoomMutation = useDeleteRoom();
  const deleteBookingMutation = useDeleteBooking();
  const joinMutation = useJoinBooking();
  const leaveMutation = useLeaveBooking();

  const [bookingModal, setBookingModal] = useState<BookingModalState>({
    key: 0,
    open: false,
    booking: null,
  });

  const [deletingBooking, setDeletingBooking] = useState<Booking | null>(null);
  const [editRoomOpen, setEditRoomOpen] = useState(false);
  const [deleteRoomOpen, setDeleteRoomOpen] = useState(false);

  const isAdmin = room?.myRole === "ADMIN";

  const openBookingModal = (booking: Booking | null = null) => {
    setBookingModal((prev) => ({
      key: prev.key + 1,
      open: true,
      booking,
    }));
  };

  const closeBookingModal = () => {
    setBookingModal((prev) => ({
      ...prev,
      open: false,
    }));
  };

  const handleConfirmDeleteRoom = () => {
    if (!room) return;

    deleteRoomMutation.mutate(room.id, {
      onSuccess: () => router.replace(ROUTES.HOME),
    });
  };

  const handleConfirmDeleteBooking = () => {
    if (!deletingBooking || !room) return;

    deleteBookingMutation.mutate(
      {
        bookingId: deletingBooking.id,
        roomId: room.id,
      },
      {
        onSuccess: () => setDeletingBooking(null),
      },
    );
  };

  if (roomLoading) {
    return (
      <Stack spacing={3}>
        <Skeleton variant="rounded" height={110} sx={{ borderRadius: 3 }} />
        <Skeleton variant="rounded" height={340} sx={{ borderRadius: 3 }} />
      </Stack>
    );
  }

  if (roomError || !room) {
    return (
      <Stack spacing={2} sx={{ alignItems: "flex-start" }}>
        <Button
          startIcon={<ArrowBackRounded />}
          onClick={() => router.push(ROUTES.HOME)}
        >
          Back to rooms
        </Button>

        <Alert severity="error" sx={{ width: "100%" }}>
          Room not found or you dont have access to it.
        </Alert>
      </Stack>
    );
  }

  return (
    <Box>
      <RoomHeader
        room={room}
        isAdmin={isAdmin}
        onBack={() => router.push(ROUTES.HOME)}
        onBook={() => openBookingModal()}
        onEdit={() => setEditRoomOpen(true)}
        onDelete={() => setDeleteRoomOpen(true)}
      />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "minmax(0, 1fr) 340px",
          },
          gap: 3,
          alignItems: "start",
        }}
      >
        <RoomSchedule
          bookings={bookings}
          isLoading={bookingsLoading}
          isError={bookingsError}
          isAdmin={isAdmin}
          currentUserId={currentUser?.id}
          onBook={() => openBookingModal()}
          onEdit={openBookingModal}
          onDelete={setDeletingBooking}
          onJoin={(bookingId) =>
            joinMutation.mutate({ bookingId, roomId: room.id })
          }
          onLeave={(bookingId) =>
            leaveMutation.mutate({ bookingId, roomId: room.id })
          }
          isTogglingParticipation={(bookingId) =>
            (joinMutation.isPending &&
              joinMutation.variables?.bookingId === bookingId) ||
            (leaveMutation.isPending &&
              leaveMutation.variables?.bookingId === bookingId)
          }
        />

        <RoomMembersPanel
          roomId={room.id}
          members={room.members ?? []}
          isAdmin={isAdmin}
          currentUserId={currentUser?.id}
        />
      </Box>

      <BookingModal
        key={bookingModal.key}
        open={bookingModal.open}
        onClose={closeBookingModal}
        roomId={room.id}
        booking={bookingModal.booking}
      />

      <RoomModal
        open={editRoomOpen}
        onClose={() => setEditRoomOpen(false)}
        room={room}
      />

      <Dialog
        open={deleteRoomOpen}
        onClose={
          deleteRoomMutation.isPending
            ? undefined
            : () => setDeleteRoomOpen(false)
        }
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle sx={{ fontWeight: 700 }}>Delete meeting room?</DialogTitle>

        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Are you sure you want to delete <strong>{room.name}</strong>? All
            bookings inside will be permanently removed.
          </Typography>
        </DialogContent>

        <DialogActions disableSpacing sx={{ px: 3, pb: 2.5, gap: 1.5 }}>
          <Button
            fullWidth
            variant="outlined"
            onClick={() => setDeleteRoomOpen(false)}
            disabled={deleteRoomMutation.isPending}
            color="inherit"
          >
            Cancel
          </Button>

          <Button
            fullWidth
            variant="contained"
            color="error"
            onClick={handleConfirmDeleteRoom}
            disabled={deleteRoomMutation.isPending}
          >
            {deleteRoomMutation.isPending ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              "Delete"
            )}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={Boolean(deletingBooking)}
        onClose={
          deleteBookingMutation.isPending
            ? undefined
            : () => setDeletingBooking(null)
        }
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle sx={{ fontWeight: 700 }}>Cancel booking?</DialogTitle>

        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Cancel <strong>{deletingBooking?.description}</strong>? This time
            slot will become available again.
          </Typography>
        </DialogContent>

        <DialogActions disableSpacing sx={{ px: 3, pb: 2.5, gap: 1.5 }}>
          <Button
            fullWidth
            variant="outlined"
            onClick={() => setDeletingBooking(null)}
            disabled={deleteBookingMutation.isPending}
            color="inherit"
          >
            Keep
          </Button>

          <Button
            fullWidth
            variant="contained"
            color="error"
            onClick={handleConfirmDeleteBooking}
            disabled={deleteBookingMutation.isPending}
          >
            {deleteBookingMutation.isPending ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              "Cancel booking"
            )}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

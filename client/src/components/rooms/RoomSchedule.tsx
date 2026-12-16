"use client";
import { useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Paper,
  Skeleton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { AddRounded, EventBusyOutlined } from "@mui/icons-material";
import { Booking } from "@/types/booking.type";
import { BookingCard } from "@/components/bookings/BookingCard";

interface RoomScheduleProps {
  bookings: Booking[];
  isLoading: boolean;
  isError: boolean;
  isAdmin: boolean;
  currentUserId?: string;
  onBook: () => void;
  onEdit: (booking: Booking) => void;
  onDelete: (booking: Booking) => void;
  onJoin: (bookingId: string) => void;
  onLeave: (bookingId: string) => void;
  isTogglingParticipation: (bookingId: string) => boolean;
}

function toLocalDateStr(iso: string): string {
  const date = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");

  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function RoomSchedule({
  bookings,
  isLoading,
  isError,
  isAdmin,
  currentUserId,
  onBook,
  onEdit,
  onDelete,
  onJoin,
  onLeave,
  isTogglingParticipation,
}: RoomScheduleProps) {
  const [dateFilter, setDateFilter] = useState("");

  const filteredBookings = useMemo(() => {
    if (!dateFilter) return bookings;

    return bookings.filter(
      (booking) => toLocalDateStr(booking.startTime) === dateFilter,
    );
  }, [bookings, dateFilter]);

  return (
    <Box>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={1.5}
        sx={{
          justifyContent: "space-between",
          alignItems: { xs: "stretch", sm: "center" },
          mb: 2,
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          Schedule ({filteredBookings.length})
        </Typography>

        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <TextField
            size="small"
            type="date"
            label="Filter by date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            slotProps={{ inputLabel: { shrink: true } }}
            sx={{ bgcolor: "background.paper" }}
          />

          {dateFilter && (
            <Button size="small" onClick={() => setDateFilter("")}>
              Clear
            </Button>
          )}
        </Stack>
      </Stack>

      {isLoading ? (
        <Stack spacing={2}>
          <Skeleton variant="rounded" height={124} sx={{ borderRadius: 3 }} />
          <Skeleton variant="rounded" height={124} sx={{ borderRadius: 3 }} />
        </Stack>
      ) : isError ? (
        <Alert severity="error">Failed to load bookings.</Alert>
      ) : filteredBookings.length === 0 ? (
        <Paper
          elevation={0}
          sx={{
            py: 6,
            px: 3,
            textAlign: "center",
            border: "1px dashed",
            borderColor: "divider",
          }}
        >
          <Stack
            spacing={1.5}
            sx={{
              alignItems: "center",
              maxWidth: 360,
              mx: "auto",
            }}
          >
            <EventBusyOutlined color="action" fontSize="large" />

            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              {dateFilter ? "No bookings on this date" : "No bookings yet"}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              {dateFilter
                ? "The room is completely free on the selected day."
                : isAdmin
                  ? "Schedule the first meeting in this room."
                  : "Room admins haven't scheduled any meetings yet."}
            </Typography>

            {isAdmin && !dateFilter && (
              <Button
                variant="contained"
                startIcon={<AddRounded />}
                onClick={onBook}
              >
                Book Room
              </Button>
            )}
          </Stack>
        </Paper>
      ) : (
        <Stack spacing={2}>
          {filteredBookings.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
              currentUserId={currentUserId}
              isAdmin={isAdmin}
              onJoin={onJoin}
              onLeave={onLeave}
              onEdit={onEdit}
              onDelete={onDelete}
              isTogglingParticipation={isTogglingParticipation(booking.id)}
            />
          ))}
        </Stack>
      )}
    </Box>
  );
}

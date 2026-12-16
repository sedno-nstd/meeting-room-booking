"use client";
import {
  Avatar,
  Box,
  Button,
  Chip,
  IconButton,
  Paper,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import {
  AccessTimeRounded,
  CalendarTodayRounded,
  DeleteOutlineRounded,
  EditOutlined,
  PersonAddAlt1Rounded,
  PersonRemoveOutlined,
} from "@mui/icons-material";
import { Booking } from "@/types/booking.type";
import { useEffect, useState } from "react";
import { formatBookingDate, formatBookingTimeRange } from "@/lib/date";

interface BookingCardProps {
  booking: Booking;
  currentUserId?: string;
  isAdmin: boolean;
  onJoin: (bookingId: string) => void;
  onLeave: (bookingId: string) => void;
  onEdit: (booking: Booking) => void;
  onDelete: (booking: Booking) => void;
  isTogglingParticipation?: boolean;
}

export function BookingCard({
  booking,
  currentUserId,
  isAdmin,
  onJoin,
  onLeave,
  onEdit,
  onDelete,
  isTogglingParticipation,
}: BookingCardProps) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(timer);
  }, []);

  const participants = booking.participants ?? [];
  const isJoined = participants.some((p) => p.id === currentUserId);
  const isPast = new Date(booking.endTime).getTime() < now;

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        border: "1px solid",
        borderColor: isJoined ? "primary.main" : "divider",
        opacity: isPast ? 0.72 : 1,
        transition: "border-color 0.15s ease",
      }}
    >
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{
          justifyContent: "space-between",
          alignItems: { xs: "stretch", sm: "flex-start" },
        }}
      >
        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Stack
            direction="row"
            spacing={1.5}
            useFlexGap
            sx={{ alignItems: "center", flexWrap: "wrap", mb: 1 }}
          >
            <Chip
              icon={
                <CalendarTodayRounded sx={{ fontSize: "14px !important" }} />
              }
              label={formatBookingDate(booking.startTime)}
              size="small"
              variant="outlined"
              sx={{ fontWeight: 600 }}
            />
            <Chip
              icon={<AccessTimeRounded sx={{ fontSize: "15px !important" }} />}
              label={formatBookingTimeRange(booking.startTime, booking.endTime)}
              size="small"
              color="primary"
              variant="outlined"
              sx={{ fontWeight: 700 }}
            />
            {isPast && <Chip label="Finished" size="small" color="default" />}
          </Stack>

          <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 700 }}>
            {booking.description}
          </Typography>

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: "block", mb: 1.5 }}
          >
            Organized by <strong>{booking.creator?.name || "Unknown"}</strong>
          </Typography>

          <Stack
            direction="row"
            spacing={0.75}
            useFlexGap
            sx={{ flexWrap: "wrap", alignItems: "center" }}
          >
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ mr: 0.5 }}
            >
              Participants ({participants.length}):
            </Typography>
            {participants.length === 0 ? (
              <Typography variant="caption" color="text.disabled">
                None yet
              </Typography>
            ) : (
              participants.map((p) => (
                <Chip
                  key={p.id}
                  size="small"
                  avatar={
                    <Avatar
                      sx={{ bgcolor: "primary.main", color: "#fff !important" }}
                    >
                      {p.name?.[0]?.toUpperCase() || "U"}
                    </Avatar>
                  }
                  label={p.id === currentUserId ? `${p.name} (You)` : p.name}
                  variant={p.id === currentUserId ? "filled" : "outlined"}
                  color={p.id === currentUserId ? "primary" : "default"}
                />
              ))
            )}
          </Stack>
        </Box>

        <Stack
          direction="row"
          spacing={1}
          sx={{
            alignItems: "center",
            justifyContent: "flex-end",
            flexShrink: 0,
          }}
        >
          {isJoined ? (
            <Button
              size="small"
              variant="outlined"
              color="inherit"
              startIcon={<PersonRemoveOutlined fontSize="small" />}
              onClick={() => onLeave(booking.id)}
              disabled={isTogglingParticipation}
            >
              Leave
            </Button>
          ) : (
            <Button
              size="small"
              variant="contained"
              startIcon={<PersonAddAlt1Rounded fontSize="small" />}
              onClick={() => onJoin(booking.id)}
              disabled={isTogglingParticipation}
            >
              Join
            </Button>
          )}

          {isAdmin && (
            <>
              <Tooltip title="Edit booking">
                <IconButton size="small" onClick={() => onEdit(booking)}>
                  <EditOutlined fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Cancel booking">
                <IconButton
                  size="small"
                  color="error"
                  onClick={() => onDelete(booking)}
                >
                  <DeleteOutlineRounded fontSize="small" />
                </IconButton>
              </Tooltip>
            </>
          )}
        </Stack>
      </Stack>
    </Paper>
  );
}

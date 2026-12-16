"use client";
import {
  Alert,
  Box,
  Button,
  Paper,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import { AddRounded, MeetingRoomOutlined } from "@mui/icons-material";
import { Room } from "@/types/room.type";
import { RoomCard } from "./RoomCard";

interface RoomListProps {
  rooms: Room[];
  isLoading: boolean;
  isError: boolean;
  hasFilters: boolean;
  onCreateClick: () => void;
  onEdit: (room: Room) => void;
  onDelete: (room: Room) => void;
  deletingId?: string | null;
}

const GRID_SX = {
  display: "grid",
  gridTemplateColumns: {
    xs: "1fr",
    sm: "repeat(2, minmax(0, 1fr))",
    md: "repeat(3, minmax(0, 1fr))",
  },
  gap: 2.5,
};

export function RoomList({
  rooms,
  isLoading,
  isError,
  hasFilters,
  onCreateClick,
  onEdit,
  onDelete,
  deletingId,
}: RoomListProps) {
  if (isLoading) {
    return (
      <Box sx={GRID_SX}>
        {Array.from({ length: 6 }).map((_, idx) => (
          <Skeleton
            key={idx}
            variant="rounded"
            height={176}
            sx={{ borderRadius: 3 }}
          />
        ))}
      </Box>
    );
  }

  if (isError) {
    return (
      <Alert severity="error">
        Failed to load meeting rooms. Please refresh the page.
      </Alert>
    );
  }

  if (rooms.length === 0) {
    return (
      <Paper
        elevation={0}
        sx={{
          py: 7,
          px: 3,
          textAlign: "center",
          border: "1px dashed",
          borderColor: "divider",
        }}
      >
        <Stack
          spacing={1.5}
          sx={{ alignItems: "center", maxWidth: 380, mx: "auto" }}
        >
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 3,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "primary.light",
              color: "primary.main",
            }}
          >
            <MeetingRoomOutlined />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            {hasFilters ? "No matching rooms" : "No meeting rooms yet"}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {hasFilters
              ? "Try adjusting your search query or role filter."
              : "Create your first meeting room to invite teammates and start scheduling."}
          </Typography>
          {!hasFilters && (
            <Button
              variant="contained"
              startIcon={<AddRounded />}
              onClick={onCreateClick}
              sx={{ mt: 1 }}
            >
              Create Room
            </Button>
          )}
        </Stack>
      </Paper>
    );
  }

  return (
    <Box sx={GRID_SX}>
      {rooms.map((room) => (
        <RoomCard
          key={room.id}
          room={room}
          onEdit={onEdit}
          onDelete={onDelete}
          isDeleting={deletingId === room.id}
        />
      ))}
    </Box>
  );
}

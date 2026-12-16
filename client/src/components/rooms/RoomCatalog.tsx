"use client";
import { useMemo, useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  Typography,
} from "@mui/material";
import { AddRounded } from "@mui/icons-material";
import { Room } from "@/types/room.type";
import { RoomList } from "./RoomList";
import { RoomModal } from "./RoomModal";
import { useDeleteRoom, useRooms } from "@/hooks/useRoom";
import { RoomFilters } from "./RoomFilters";

type RoleFilter = "ALL" | "ADMIN" | "USER";

export function RoomCatalog() {
  const { data: rooms = [], isLoading, isError } = useRooms();
  const deleteMutation = useDeleteRoom();

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("ALL");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);
  const [deletingRoom, setDeletingRoom] = useState<Room | null>(null);

  const filteredRooms = useMemo(() => {
    const query = search.trim().toLowerCase();

    return rooms.filter((room) => {
      const matchesRole = roleFilter === "ALL" || room.myRole === roleFilter;

      const matchesQuery =
        !query ||
        room.name.toLowerCase().includes(query) ||
        (room.description ?? "").toLowerCase().includes(query);

      return matchesRole && matchesQuery;
    });
  }, [rooms, search, roleFilter]);

  const adminCount = useMemo(
    () => rooms.filter((room) => room.myRole === "ADMIN").length,
    [rooms],
  );

  const handleOpenCreate = () => {
    setEditingRoom(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (room: Room) => {
    setEditingRoom(room);
    setModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!deletingRoom) return;

    deleteMutation.mutate(deletingRoom.id, {
      onSuccess: () => setDeletingRoom(null),
    });
  };

  return (
    <Box>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{
          alignItems: { xs: "stretch", sm: "center" },
          justifyContent: "space-between",
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Meeting Rooms
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {rooms.length} accessible · {adminCount} managed by you
          </Typography>
        </Box>

        {rooms.length > 0 && (
          <Button
            variant="contained"
            startIcon={<AddRounded />}
            onClick={handleOpenCreate}
            sx={{ px: 2.5, py: 1, alignSelf: { xs: "flex-start", sm: "auto" } }}
          >
            New Room
          </Button>
        )}
      </Stack>

      <RoomFilters
        search={search}
        onSearchChange={setSearch}
        roleFilter={roleFilter}
        onRoleFilterChange={setRoleFilter}
        totalCount={rooms.length}
        adminCount={adminCount}
      />

      <RoomList
        rooms={filteredRooms}
        isLoading={isLoading}
        isError={isError}
        hasFilters={Boolean(search.trim()) || roleFilter !== "ALL"}
        onCreateClick={handleOpenCreate}
        onEdit={handleOpenEdit}
        onDelete={setDeletingRoom}
        deletingId={deleteMutation.isPending ? deleteMutation.variables : null}
      />

      <Dialog
        open={Boolean(deletingRoom)}
        onClose={
          deleteMutation.isPending ? undefined : () => setDeletingRoom(null)
        }
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle sx={{ fontWeight: 700 }}>Delete meeting room?</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Are you sure you want to delete{" "}
            <Box
              component="span"
              sx={{ fontWeight: 700, color: "text.primary" }}
            >
              {deletingRoom?.name}
            </Box>
            ? All bookings and member access inside this room will be
            permanently removed.
          </Typography>
        </DialogContent>
        <DialogActions disableSpacing sx={{ px: 3, pb: 2.5, gap: 1.5 }}>
          <Button
            fullWidth
            variant="outlined"
            color="inherit"
            onClick={() => setDeletingRoom(null)}
            disabled={deleteMutation.isPending}
          >
            Cancel
          </Button>
          <Button
            fullWidth
            variant="contained"
            color="error"
            onClick={handleConfirmDelete}
            disabled={deleteMutation.isPending}
          >
            {deleteMutation.isPending ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              "Delete"
            )}
          </Button>
        </DialogActions>
      </Dialog>

      <RoomModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        room={editingRoom}
      />
    </Box>
  );
}

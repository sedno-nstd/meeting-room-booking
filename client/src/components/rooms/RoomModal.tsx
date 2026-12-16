"use client";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
} from "@mui/material";
import { CreateRoomDto, createRoomSchema } from "@/schemas/room.schema";
import { Room } from "@/types/room.type";
import { useCreateRoom, useUpdateRoom } from "@/hooks/useRoom";

interface RoomModalProps {
  open: boolean;
  onClose: () => void;
  room?: Room | null;
}

export function RoomModal({ open, onClose, room }: RoomModalProps) {
  const isEdit = Boolean(room);
  const createMutation = useCreateRoom();
  const updateMutation = useUpdateRoom();
  const isPending = createMutation.isPending || updateMutation.isPending;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateRoomDto>({
    resolver: zodResolver(createRoomSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  useEffect(() => {
    if (open) {
      reset({
        name: room?.name ?? "",
        description: room?.description ?? "",
      });
    }
  }, [open, room, reset]);

  const onSubmit = (dto: CreateRoomDto) => {
    if (isEdit && room) {
      updateMutation.mutate(
        { id: room.id, dto },
        { onSuccess: () => onClose() },
      );
    } else {
      createMutation.mutate(dto, {
        onSuccess: () => onClose(),
      });
    }
  };

  return (
    <Dialog
      open={open}
      onClose={isPending ? undefined : onClose}
      fullWidth
      maxWidth="xs"
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogTitle sx={{ fontWeight: 700 }}>
          {isEdit ? "Edit meeting room" : "Create meeting room"}
        </DialogTitle>

        <DialogContent>
          <Stack spacing={2.5} sx={{ mt: 1 }}>
            <TextField
              {...register("name")}
              label="Room name"
              placeholder="e.g. Boardroom A"
              fullWidth
              autoFocus
              error={!!errors.name}
              helperText={errors.name?.message}
              disabled={isPending}
            />

            <TextField
              {...register("description")}
              label="Description"
              placeholder="Floor 3, projector & whiteboard"
              fullWidth
              multiline
              rows={3}
              error={!!errors.description}
              helperText={errors.description?.message}
              disabled={isPending}
            />
          </Stack>
        </DialogContent>

        <DialogActions disableSpacing sx={{ px: 3, pb: 2.5, gap: 1.5 }}>
          <Button
            fullWidth
            variant="outlined"
            onClick={onClose}
            disabled={isPending}
            color="inherit"
          >
            Cancel
          </Button>
          <Button
            fullWidth
            type="submit"
            variant="contained"
            disabled={isPending}
          >
            {isPending ? (
              <CircularProgress size={20} color="inherit" />
            ) : isEdit ? (
              "Save changes"
            ) : (
              "Create room"
            )}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

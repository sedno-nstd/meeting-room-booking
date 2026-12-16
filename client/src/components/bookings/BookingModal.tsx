"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Alert,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
} from "@mui/material";
import {
  CreateBookingDto,
  createBookingSchema,
} from "@/schemas/booking.schema";
import { useCreateBooking, useUpdateBooking } from "@/hooks/useBooking";
import { Booking } from "@/types/booking.type";
import { getErrorMessage } from "@/lib/api";
import { toLocalDateInput, toLocalTimeInput } from "@/lib/date";

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  roomId: string;
  booking?: Booking | null;
}

function getBookingFormValues(booking?: Booking | null): CreateBookingDto {
  if (!booking) {
    const now = new Date();

    return {
      description: "",
      date: toLocalDateInput(now),
      startTime: "10:00",
      endTime: "11:00",
    };
  }

  const start = new Date(booking.startTime);
  const end = new Date(booking.endTime);

  return {
    description: booking.description,
    date: toLocalDateInput(start),
    startTime: toLocalTimeInput(start),
    endTime: toLocalTimeInput(end),
  };
}

export function BookingModal({
  open,
  onClose,
  roomId,
  booking,
}: BookingModalProps) {
  const isEdit = Boolean(booking);
  const createMutation = useCreateBooking();
  const updateMutation = useUpdateBooking();
  const isPending = createMutation.isPending || updateMutation.isPending;
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateBookingDto>({
    resolver: zodResolver(createBookingSchema),
    defaultValues: getBookingFormValues(booking),
  });

  const onSubmit = (dto: CreateBookingDto) => {
    setServerError(null);
    const startTime = new Date(`${dto.date}T${dto.startTime}`).toISOString();
    const endTime = new Date(`${dto.date}T${dto.endTime}`).toISOString();

    if (isEdit && booking) {
      updateMutation.mutate(
        {
          bookingId: booking.id,
          roomId,
          dto: {
            description: dto.description,
            startTime,
            endTime,
          },
        },
        {
          onSuccess: () => onClose(),
          onError: (err) =>
            setServerError(getErrorMessage(err, "Failed to update booking")),
        },
      );
    } else {
      createMutation.mutate(
        {
          roomId,
          description: dto.description,
          startTime,
          endTime,
        },
        {
          onSuccess: () => onClose(),
          onError: (err) =>
            setServerError(getErrorMessage(err, "Failed to book room")),
        },
      );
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
          {isEdit ? "Edit booking" : "Book meeting room"}
        </DialogTitle>

        <DialogContent>
          <Stack spacing={2.5} sx={{ mt: 1 }}>
            {serverError && <Alert severity="error">{serverError}</Alert>}

            <TextField
              {...register("description")}
              label="Meeting topic / description"
              placeholder="e.g. Sprint Planning"
              fullWidth
              autoFocus
              error={!!errors.description}
              helperText={errors.description?.message}
              disabled={isPending}
            />

            <TextField
              {...register("date")}
              label="Date"
              type="date"
              fullWidth
              slotProps={{
                inputLabel: { shrink: true },
                htmlInput: { min: toLocalDateInput(new Date()) },
              }}
              error={!!errors.date}
              helperText={errors.date?.message}
              disabled={isPending}
            />

            <Stack direction="row" spacing={2}>
              <TextField
                {...register("startTime")}
                label="Start time"
                type="time"
                fullWidth
                slotProps={{ inputLabel: { shrink: true } }}
                error={!!errors.startTime}
                helperText={errors.startTime?.message}
                disabled={isPending}
              />

              <TextField
                {...register("endTime")}
                label="End time"
                type="time"
                fullWidth
                slotProps={{ inputLabel: { shrink: true } }}
                error={!!errors.endTime}
                helperText={errors.endTime?.message}
                disabled={isPending}
              />
            </Stack>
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
              "Confirm booking"
            )}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

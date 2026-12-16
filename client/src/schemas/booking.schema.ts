import { toLocalDateInput } from "@/lib/date";
import { z } from "zod";

const baseBookingSchema = z.object({
  description: z
    .string()
    .min(2, "Description must be at least 2 characters")
    .max(250, "Description is too long"),
  date: z.iso.date({ message: "Invalid date" }),
  startTime: z.iso.time({ message: "Invalid start time" }),
  endTime: z.iso.time({ message: "Invalid end time" }),
});

export const createBookingSchema = baseBookingSchema
  .refine((data) => data.date >= toLocalDateInput(new Date()), {
    message: "Date cannot be in the past",
    path: ["date"],
  })
  .refine((data) => data.endTime > data.startTime, {
    message: "End time must be after start time",
    path: ["endTime"],
  });

export const updateBookingSchema = baseBookingSchema
  .partial()
  .refine(
    (data) => !data.startTime || !data.endTime || data.endTime > data.startTime,
    {
      message: "End time must be after start time",
      path: ["endTime"],
    },
  );

export type CreateBookingDto = z.infer<typeof createBookingSchema>;
export type UpdateBookingDto = z.infer<typeof updateBookingSchema>;

import { z } from "zod";

export const createRoomSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  description: z.string().max(750, "Description is too long").optional(),
});

export const updateRoomSchema = createRoomSchema.partial();

export const addMemberSchema = z.object({
  email: z.string().email("Enter a valid email"),
  role: z.enum(["ADMIN", "USER"]),
});

export type CreateRoomDto = z.infer<typeof createRoomSchema>;
export type UpdateRoomDto = z.infer<typeof updateRoomSchema>;
export type AddMemberFormDto = z.infer<typeof addMemberSchema>;

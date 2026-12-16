"use client";
import { useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Chip,
  Divider,
  IconButton,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import { PersonAddRounded, PersonRemoveOutlined } from "@mui/icons-material";
import { RoomMember, RoomRole } from "@/types/room.type";
import { useAddMember, useRemoveMember } from "@/hooks/useRoom";

interface RoomMembersPanelProps {
  roomId: string;
  members: RoomMember[];
  isAdmin: boolean;
  currentUserId?: string;
}

export function RoomMembersPanel({
  roomId,
  members,
  isAdmin,
  currentUserId,
}: RoomMembersPanelProps) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<RoomRole>("USER");

  const addMemberMutation = useAddMember();
  const removeMemberMutation = useRemoveMember();

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;

    addMemberMutation.mutate(
      { roomId, dto: { email: trimmed, role } },
      {
        onSuccess: () => {
          setEmail("");
          setRole("USER");
        },
      },
    );
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        border: "1px solid",
        borderColor: "divider",
      }}
    >
      <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>
        Room Members ({members.length})
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        {isAdmin
          ? "Invite colleagues by email and assign their room role."
          : "People who have access to this meeting room."}
      </Typography>

      {isAdmin && (
        <>
          <Stack
            component="form"
            onSubmit={handleAdd}
            spacing={1.5}
            sx={{ mb: 2.5 }}
          >
            <TextField
              size="small"
              type="email"
              label="Colleague email"
              placeholder="colleague@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={addMemberMutation.isPending}
              required
              fullWidth
            />

            <Stack direction="row" spacing={1}>
              <TextField
                select
                size="small"
                label="Role"
                value={role}
                onChange={(e) => setRole(e.target.value as RoomRole)}
                disabled={addMemberMutation.isPending}
                sx={{ minWidth: 120 }}
              >
                <MenuItem value="USER">User</MenuItem>
                <MenuItem value="ADMIN">Admin</MenuItem>
              </TextField>

              <Button
                type="submit"
                variant="contained"
                fullWidth
                startIcon={<PersonAddRounded />}
                disabled={addMemberMutation.isPending || !email.trim()}
              >
                Add
              </Button>
            </Stack>
          </Stack>
          <Divider sx={{ mb: 2 }} />
        </>
      )}

      <Stack spacing={1.5}>
        {members.map((member) => {
          const isMe = member.userId === currentUserId;
          const memberIsAdmin = member.role === "ADMIN";

          return (
            <Stack
              key={member.id}
              direction="row"
              spacing={1.5}
              sx={{ alignItems: "center", justifyContent: "space-between" }}
            >
              <Stack
                direction="row"
                spacing={1.25}
                sx={{ alignItems: "center", minWidth: 0 }}
              >
                <Avatar
                  sx={{
                    width: 34,
                    height: 34,
                    fontSize: 14,
                    fontWeight: 700,
                    bgcolor: memberIsAdmin ? "primary.main" : "grey.400",
                  }}
                >
                  {member.user?.name?.[0]?.toUpperCase() || "U"}
                </Avatar>
                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="body2" noWrap sx={{ fontWeight: 600 }}>
                    {member.user?.name} {isMe && "(You)"}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    noWrap
                    sx={{ display: "block" }}
                  >
                    {member.user?.email}
                  </Typography>
                </Box>
              </Stack>

              <Stack
                direction="row"
                spacing={0.5}
                sx={{ alignItems: "center", flexShrink: 0 }}
              >
                <Chip
                  label={memberIsAdmin ? "Admin" : "Member"}
                  size="small"
                  color={memberIsAdmin ? "primary" : "default"}
                  variant={memberIsAdmin ? "filled" : "outlined"}
                  sx={{ fontWeight: 600, fontSize: 11 }}
                />

                {isAdmin && !isMe && (
                  <Tooltip title="Remove from room">
                    <IconButton
                      size="small"
                      color="error"
                      disabled={removeMemberMutation.isPending}
                      onClick={() =>
                        removeMemberMutation.mutate({
                          roomId,
                          memberUserId: member.userId,
                        })
                      }
                    >
                      <PersonRemoveOutlined fontSize="small" />
                    </IconButton>
                  </Tooltip>
                )}
              </Stack>
            </Stack>
          );
        })}
      </Stack>
    </Paper>
  );
}

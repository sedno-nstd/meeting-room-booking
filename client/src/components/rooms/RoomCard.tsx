"use client";
import { useRouter } from "next/navigation";
import {
  Avatar,
  AvatarGroup,
  Box,
  Chip,
  IconButton,
  Paper,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import {
  DeleteOutlineRounded,
  EditOutlined,
  MeetingRoomRounded,
} from "@mui/icons-material";
import { Room } from "@/types/room.type";
import { ROUTES } from "@/lib/routes";

interface RoomCardProps {
  room: Room;
  onEdit: (room: Room) => void;
  onDelete: (room: Room) => void;
  isDeleting?: boolean;
}

export function RoomCard({
  room,
  onEdit,
  onDelete,
  isDeleting,
}: RoomCardProps) {
  const router = useRouter();
  const isAdmin = room.myRole === "ADMIN";
  const members = room.members ?? [];

  return (
    <Paper
      onClick={() => router.push(ROUTES.ROOMS.BY_ID(room.id))}
      elevation={0}
      sx={{
        p: 2.5,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        cursor: "pointer",
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
        transition: "border-color 200ms ease, box-shadow 200ms ease",
        "&:hover": {
          borderColor: "rgba(71, 91, 128, 0.45)",
          boxShadow: "0 3px 12px rgba(15, 23, 42, 0.05)",
        },
      }}
    >
      <Box sx={{ minWidth: 0 }}>
        <Stack
          direction="row"
          spacing={1.5}
          sx={{
            alignItems: "flex-start",
            justifyContent: "space-between",
            mb: 1.5,
          }}
        >
          <Stack
            direction="row"
            spacing={1.25}
            sx={{ alignItems: "center", minWidth: 0 }}
          >
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: 2,
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: "#f1f5f9",
                color: "#64748b",
              }}
            >
              <MeetingRoomRounded fontSize="small" />
            </Box>

            <Typography
              variant="subtitle1"
              noWrap
              sx={{
                fontWeight: 650,
                color: "text.primary",
              }}
            >
              {room.name}
            </Typography>
          </Stack>

          <Chip
            label={isAdmin ? "Admin" : "Member"}
            size="small"
            variant="outlined"
            sx={{
              height: 24,
              flexShrink: 0,
              fontSize: 11,
              fontWeight: 600,
              color: "text.secondary",
              borderColor: "divider",
              bgcolor: "background.default",
            }}
          />
        </Stack>

        <Typography
          variant="body2"
          color={room.description ? "text.secondary" : "text.disabled"}
          sx={{
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            overflowWrap: "anywhere",
            minHeight: 40,
            lineHeight: 1.6,
            fontStyle: room.description ? "normal" : "italic",
          }}
        >
          {room.description || "No description provided"}
        </Typography>
      </Box>

      <Stack
        direction="row"
        sx={{
          alignItems: "center",
          justifyContent: "space-between",
          mt: 2.5,
          pt: 1.5,
          borderTop: "1px solid",
          borderColor: "divider",
        }}
      >
        <Stack
          direction="row"
          spacing={1}
          sx={{ alignItems: "center", minWidth: 0 }}
        >
          <AvatarGroup
            max={4}
            sx={{
              "& .MuiAvatar-root": {
                width: 27,
                height: 27,
                fontSize: 11,
                fontWeight: 600,
                bgcolor: "primary.light",
                color: "primary.main",
                border: "2px solid white",
              },
            }}
          >
            {members.map((m) => (
              <Tooltip key={m.id} title={m.user?.name || "Member"}>
                <Avatar>{m.user?.name?.[0]?.toUpperCase() || "U"}</Avatar>
              </Tooltip>
            ))}
          </AvatarGroup>

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ fontWeight: 500, whiteSpace: "nowrap" }}
          >
            {members.length} {members.length === 1 ? "member" : "members"}
          </Typography>
        </Stack>

        {isAdmin && (
          <Stack
            direction="row"
            spacing={0.5}
            onClick={(e) => e.stopPropagation()}
          >
            <Tooltip title="Edit room">
              <IconButton
                size="small"
                onClick={() => onEdit(room)}
                disabled={isDeleting}
                sx={{
                  color: "text.secondary",
                  transition: "color 200ms ease, background-color 200ms ease",
                  "&:hover": {
                    color: "primary.main",
                    bgcolor: "primary.light",
                  },
                }}
              >
                <EditOutlined fontSize="small" />
              </IconButton>
            </Tooltip>

            <Tooltip title="Delete room">
              <IconButton
                size="small"
                onClick={() => onDelete(room)}
                disabled={isDeleting}
                sx={{
                  color: "text.secondary",
                  transition: "color 200ms ease, background-color 200ms ease",
                  "&:hover": {
                    color: "error.main",
                    bgcolor: "rgba(239, 68, 68, 0.12)",
                  },
                }}
              >
                <DeleteOutlineRounded fontSize="small" />
              </IconButton>
            </Tooltip>
          </Stack>
        )}
      </Stack>
    </Paper>
  );
}

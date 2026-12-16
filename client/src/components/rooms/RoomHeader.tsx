"use client";
import { Box, Button, Chip, Paper, Stack, Typography } from "@mui/material";
import {
  AddRounded,
  ArrowBackRounded,
  DeleteOutlineRounded,
  EditOutlined,
} from "@mui/icons-material";
import { Room } from "@/types/room.type";

interface RoomHeaderProps {
  room: Room;
  isAdmin: boolean;
  onBack: () => void;
  onBook: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function RoomHeader({
  room,
  isAdmin,
  onBack,
  onBook,
  onEdit,
  onDelete,
}: RoomHeaderProps) {
  return (
    <>
      <Button
        startIcon={<ArrowBackRounded />}
        onClick={onBack}
        sx={{ mb: 2, color: "text.secondary" }}
      >
        Back to rooms
      </Button>

      <Paper
        elevation={0}
        sx={{
          position: "relative",
          overflow: "hidden",
          p: 3,
          pt: 3.5,
          mb: 3,
          border: "1px solid",
          borderColor: "divider",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            bgcolor: isAdmin ? "primary.main" : "secondary.main",
          },
        }}
      >
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={2}
          sx={{
            justifyContent: "space-between",
            alignItems: { xs: "stretch", md: "flex-start" },
          }}
        >
          <Box>
            <Stack
              direction="row"
              spacing={1.5}
              sx={{ alignItems: "center", mb: 1 }}
            >
              <Typography variant="h5" sx={{ fontWeight: 700 }}>
                {room.name}
              </Typography>

              <Chip
                label={isAdmin ? "Admin" : "Member"}
                size="small"
                color={isAdmin ? "primary" : "default"}
                variant={isAdmin ? "filled" : "outlined"}
                sx={{ fontWeight: 600 }}
              />
            </Stack>

            <Typography variant="body2" color="text.secondary">
              {room.description || "No description provided for this room."}
            </Typography>
          </Box>

          {isAdmin && (
            <Stack
              direction="row"
              spacing={1}
              useFlexGap
              sx={{ flexWrap: "wrap", flexShrink: 0 }}
            >
              <Button
                variant="contained"
                startIcon={<AddRounded />}
                onClick={onBook}
              >
                Book Room
              </Button>

              <Button
                variant="outlined"
                startIcon={<EditOutlined />}
                onClick={onEdit}
              >
                Edit
              </Button>

              <Button
                variant="outlined"
                color="error"
                startIcon={<DeleteOutlineRounded />}
                onClick={onDelete}
              >
                Delete
              </Button>
            </Stack>
          )}
        </Stack>
      </Paper>
    </>
  );
}

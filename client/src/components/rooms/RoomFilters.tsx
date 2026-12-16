"use client";
import {
  InputBase,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import { SearchRounded } from "@mui/icons-material";

export type RoleFilter = "ALL" | "ADMIN" | "USER";

interface RoomFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  roleFilter: RoleFilter;
  onRoleFilterChange: (value: RoleFilter) => void;
  totalCount: number;
  adminCount: number;
}

export function RoomFilters({
  search,
  onSearchChange,
  roleFilter,
  onRoleFilterChange,
  totalCount,
  adminCount,
}: RoomFiltersProps) {
  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={1.5}
      sx={{
        alignItems: { xs: "stretch", sm: "center" },
        mb: 3,
      }}
    >
      <InputBase
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search rooms by name or description..."
        startAdornment={
          <SearchRounded
            fontSize="small"
            sx={{ color: "text.secondary", mr: 1 }}
          />
        }
        sx={{
          flex: 1,
          minWidth: 0,
          px: 1.5,
          py: 0.5,
          borderRadius: 1,
          bgcolor: "background.paper",
          border: "1px solid",
          borderColor: "divider",
          fontSize: 14,
          transition: "all 200ms ease",
          "&:hover": {
            borderColor: "text.primary",
          },
          "&.Mui-focused": {
            borderColor: "primary.main",
            boxShadow: "0 0 0 3px rgba(99, 102, 241, 0.12)",
          },
        }}
      />

      <ToggleButtonGroup
        size="small"
        exclusive
        value={roleFilter}
        onChange={(_e, val) => val && onRoleFilterChange(val)}
        sx={{
          bgcolor: "background.paper",
          flexShrink: 0,
          alignSelf: { xs: "flex-start", sm: "center" },
          "& .MuiToggleButton-root": {
            px: 2,
            textTransform: "none",
            fontWeight: 600,
            whiteSpace: "nowrap",
            transition: "background-color 200ms ease, color 200ms ease",
          },
        }}
      >
        <ToggleButton value="ALL">All ({totalCount})</ToggleButton>
        <ToggleButton value="ADMIN">Admin ({adminCount})</ToggleButton>
        <ToggleButton value="USER">
          Member ({totalCount - adminCount})
        </ToggleButton>
      </ToggleButtonGroup>
    </Stack>
  );
}

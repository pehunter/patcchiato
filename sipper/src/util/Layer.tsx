import { Box } from "@mui/material";
import type React from "react";

//Container that will stack Layers ontop of each other
export function Base({ children }: { children: React.ReactNode }) {
  return (
    <Box
      sx={{
        height: "100%",
        width: "100%",
        position: "relative",
      }}
    >
      {children}
    </Box>
  );
}

//Container that positions elements on one layer
export function Layer({ children }: { children: React.ReactNode }) {
  return (
    <Box sx={{ position: "absolute", width: "100%", height: "100%" }}>
      {children}
    </Box>
  );
}

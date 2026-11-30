import { Box } from "@mui/material";
import type React from "react";

//Container that will stack Layers ontop of each other
export function Base({ children }: { children: React.ReactNode }) {
    return (
        <Box
            sx={{
                height: "100dvh",
                width: "100%",
                position: "relative",
            }}
        >
            {children}
        </Box>
    );
}

//Which side of the window to shift content to
type Alignment = "left" | "right" | "center" | "bottom";

//Container that positions elements on one layer
export function Layer({
    children,
    alignment = "left",
    z = 1,
}: {
    children: React.ReactNode;
    alignment?: Alignment;
    z?: number;
}) {
    const justify = () => {
        switch (alignment) {
            case "left":
                return "flex-start";
            case "right":
                return "flex-end";
            case "center":
                return "center";
            default:
                return "flex-start";
        }
    };

    const align = () => {
        switch (alignment) {
            case "center":
                return "center";
            case "bottom":
                return "flex-end";
            default:
                return "flex-start";
        }
    };
    return (
        <Box
            sx={{
                position: "absolute",
                display: "flex",
                width: "100%",
                height: "100%",
                justifyContent: justify(),
                alignItems: align(),
                zIndex: z,
                pointerEvents: "none",
                "& *": {
                    pointerEvents: "all",
                },
            }}
        >
            {children}
        </Box>
    );
}

export function Blocker() {
    return (
        <Box
            sx={{
                backgroundColor: "rgba(0,0,0,0.5)",
                height: "100%",
                width: "100%",
            }}
        />
    );
}

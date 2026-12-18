import { createTheme } from "@mui/material";

export const darkTheme = createTheme({
    palette: {
        mode: "dark",
    },
    typography: {
        caption: {
            color: "rgb(195, 195, 195)",
        },
    },
    components: {
        MuiPaper: {
            defaultProps: {
                square: true,
                elevation: 0,
            },
        },
        MuiCard: {
            defaultProps: {
                variant: "outlined",
            },
            styleOverrides: {
                root: {
                    backgroundColor: "inherit",
                    borderLeft: "none",
                    borderRight: "none",
                },
            },
        },
        MuiAlert: {
            styleOverrides: {
                root: {
                    padding: "0px",
                },
            },
        },
        MuiButton: {
            defaultProps: {
                variant: "text",
            },
        },
        MuiDialog: {
            defaultProps: {
                slotProps: {
                    paper: {
                        elevation: 0,
                        square: true,
                    },
                },
            },
        },
    },
});

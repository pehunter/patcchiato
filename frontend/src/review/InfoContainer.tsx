import { useCallback, useContext } from "react";
import { ModeContext } from "../util/ModeProvider";
import { Box, Button, Dialog, DialogActions, DialogContent, IconButton, Paper, Stack, Tooltip, useMediaQuery, useTheme } from "@mui/material";
import Info from "./Info";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

function InfoContainer() {
    const {mode, setMode} = useContext(ModeContext);
    const theme = useTheme();
    const useFullscreen = useMediaQuery(theme.breakpoints.down("md"));

    const hideReviews = useCallback(
        (_: React.MouseEvent<HTMLButtonElement>) => {
            setMode("map");
        },
        [],
    );
    
    const backButton = (
        <Stack
            direction="column"
            sx={{
                borderRight: "1px solid rgba(255, 255, 255, 0.12)",
            }}
        >
            <Tooltip title={"Close reviews"}>
                <IconButton size="small" onClick={hideReviews}>
                    <ChevronRightIcon />
                </IconButton>
            </Tooltip>
            <Box sx={{ flexGrow: "1" }}></Box>
        </Stack>
    );

    return useFullscreen ? (
        <Dialog open={mode === "review"} fullScreen>
            <DialogContent>
                <Info />
            </DialogContent>
            <DialogActions>
                <Button color="error" onClick={() => setMode("search")}>
                    Close
                </Button>
            </DialogActions>
        </Dialog>
    ) : (
        mode === "review" && (
            <Paper
                sx={{
                    width: "60%",
                }}
            >
                <Stack direction="row" sx={{ height: "100vh" }}>
                    {backButton}
                    <Stack sx={{ flexGrow: 1 }}>
                        <Info />
                    </Stack>
                </Stack>
            </Paper>
        )
    );
}

export default InfoContainer;
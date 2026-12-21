import {
    Alert,
    Box,
    Button,
    ButtonGroup,
    Dialog,
    DialogActions,
    IconButton,
    Paper,
    Stack,
    Tooltip,
    Typography,
    useMediaQuery,
    useTheme,
} from "@mui/material";
import { useState } from "react";
import { kanayaText } from "../util/Misc";
import LocationConstructor from "./LocationConstructor";
import ConstructionIcon from "@mui/icons-material/Construction";
import ReviewConstructor from "./ReviewConstructor";
import { useAuth } from "react-oidc-context";
import SignIn from "../util/SignIn";

const constructables = ["location", "review"] as const;
type Constructable = (typeof constructables)[number];
export type ConstructorProps = {
    submitStatus: boolean;
    setSubmitStatus: (status: boolean) => void;
    onSubmit: (success: boolean) => void;
    token: string
};

//Holds components related to object construction (locations & reviews)
export function ConstructorContainer() {
    const [open, setOpen] = useState<boolean>(false);
    const [constructor, setConstructor] = useState<Constructable>("location");
    const [submitReady, setSubmitReady] = useState<boolean>(false);
    const [showAlert, setShowAlert] = useState<boolean>(false);
    const [alertSuccess, setAlertSuccess] = useState<boolean>(true);

    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down("md"));
    const auth = useAuth();

    //Show the alert
    const issueAlert = async (success: boolean) => {
        setAlertSuccess(success);
        setShowAlert(true);
        setTimeout(() => setShowAlert(false), 5000);
    };
    
    return (
        <>
            <Paper>
                <Tooltip title={"Add new location/review"}>
                    <IconButton onClick={() => setOpen(true)}>
                        <ConstructionIcon />
                    </IconButton>
                </Tooltip>
            </Paper>
            <Dialog
                open={open}
                onClose={() => setOpen(false)}
                fullScreen={fullScreen}
            >
                <Paper
                    sx={{
                        padding: "1em",
                        flexGrow: "1",
                    }}
                >
                    {(auth.isAuthenticated && auth.user && (
                        <Stack spacing={3} sx={{ height: "100%" }}>
                            <ButtonGroup>
                                {constructables.map((type) => (
                                    <Button
                                        onClick={() => setConstructor(type)}
                                        variant={
                                            type == constructor
                                                ? "contained"
                                                : "outlined"
                                        }
                                    >
                                        {kanayaText(type)}
                                    </Button>
                                ))}
                            </ButtonGroup>
                            {constructor == "location" ? (
                                <LocationConstructor
                                    submitStatus={submitReady}
                                    setSubmitStatus={setSubmitReady}
                                    onSubmit={issueAlert}
                                    token={auth.user.access_token}
                                />
                            ) : (
                                <ReviewConstructor
                                    submitStatus={submitReady}
                                    setSubmitStatus={setSubmitReady}
                                    onSubmit={issueAlert}
                                    token={auth.user.access_token}
                                />
                            )}
                            <DialogActions>
                                {/* <Stack direction={"row"}> */}
                                {showAlert && (
                                    <Alert
                                        severity={
                                            alertSuccess ? "success" : "error"
                                        }
                                        sx={{ margin: "none" }}
                                    >
                                        {alertSuccess
                                            ? `Successfully uploaded new ${constructor}!`
                                            : `The ${constructor} could not be uploaded.`}
                                    </Alert>
                                )}
                                <Box sx={{ flexGrow: "1" }}></Box>
                                <Button
                                    color="error"
                                    onClick={() => setOpen(false)}
                                >
                                    Cancel
                                </Button>
                                <Button onClick={() => setSubmitReady(true)}>
                                    Submit
                                </Button>
                                {/* </Stack> */}
                            </DialogActions>
                        </Stack>
                    )) || (
                        <Stack spacing={3}>
                            <Typography variant="h6">
                                This session is not authenticated. If you are a
                                guest, you may not add any reviews or new
                                locations.
                            </Typography>
                            <SignIn />
                        </Stack>
                    )}
                </Paper>
            </Dialog>
        </>
    );
}

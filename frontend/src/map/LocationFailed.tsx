import { Snackbar, useMediaQuery, useTheme } from "@mui/material";
import { useContext, useEffect, useRef, useState } from "react";
import { LocationContext } from "../util/LocationProvider";

function LocationFailed() {
    const theme = useTheme();
    const smallScreen = useMediaQuery(theme.breakpoints.down("sm"));
    const [showError, setShowError] = useState<boolean>(false);
    const triggerError = useRef<boolean>(false);
    const { locationFailed } = useContext(LocationContext);

    useEffect(() => {
        if (locationFailed && !triggerError.current) {
            setShowError(true);
            triggerError.current = true;
        } else if (!locationFailed) {
            triggerError.current = false;
        }
    }, [locationFailed]);
    return (
        <Snackbar
            open={showError}
            autoHideDuration={5000}
            onClose={() => setShowError(false)}
            message={"Location could not be retrieved."}
            anchorOrigin={
                smallScreen
                    ? { vertical: "bottom", horizontal: "right" }
                    : { vertical: "top", horizontal: "center" }
            }
        />
    );
}

export default LocationFailed;

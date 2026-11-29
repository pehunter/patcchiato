import { Button, IconButton, Paper } from "@mui/material";
import { useContext } from "react";
import { LocationContext } from "../util/LocationProvider";
import LocationPinIcon from "@mui/icons-material/LocationPin";

function LocateSelf() {
    const { setRequestedLocation } = useContext(LocationContext);

    return (
        <Paper>
            <IconButton
                onClick={() => {
                    setRequestedLocation(true);
                }}
            >
                <LocationPinIcon />
            </IconButton>
        </Paper>
    );
}

export default LocateSelf;

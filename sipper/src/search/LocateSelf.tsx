import { Button } from "@mui/material";
import { useContext } from "react";
import { LocationContext } from "../util/LocationProvider";

function LocateSelf() {
    const { setRequestedLocation } = useContext(LocationContext);

    return (
        <Button
            onClick={() => {
                setRequestedLocation(true);
            }}
        >
            Locate
        </Button>
    );
}

export default LocateSelf;

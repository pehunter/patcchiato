import { Alert, Box, Button, Grid, IconButton, Stack, TextField, Typography } from "@mui/material";
import LocationPinIcon from '@mui/icons-material/LocationPin';
import { useCallback, useEffect, useRef, useState } from "react";
import type { LatLng } from "leaflet";
import { getAddressLatLong } from "../util/Misc";
import type { ConstructorProps } from "./ConstructContainer";


function LocationConstructor({submitStatus, setSubmitStatus, onSuccess}: ConstructorProps) {
    const [name, setName] = useState<string>("");
    const [address, setAddress] = useState<string>("");
    const [latlong, setLatLong] = useState<LatLng | null>(null);
    const [showErrors, setShowErrors] = useState<boolean>(false);
    const issuedSubmit = useRef<boolean>(false);

    //Try to retrieve lat/long coordinates from current address
    const locateAddress = async () => {
        let addressResult = await getAddressLatLong(address);

        //Update address on successful result
        if (addressResult !== null) {
            setAddress(addressResult.address);
            setLatLong(addressResult.latlng);
        } else {
            setLatLong(null);
            setShowErrors(true);
        }
    };

    //Current errors with form
    const errors = {
        //Must have a name
        name: { enabled: name.length === 0, message: "Name must not be empty" },
        //Must have an address
        address: {
            enabled: address.length === 0,
            message: "Address must not be empty",
        },
        //Must have found a location
        latlong: { enabled: latlong === null, message: "Location not found" },
    };

    //Attempt to submit form
    const trySubmit = useCallback(() => {
        const enabledErrors = Object.values(errors).filter(
            (value) => value.enabled,
        );

        if (enabledErrors.length > 0) {
            setShowErrors(true);
        } else {
            console.log("All valid and submitting");

            //Reset
            setName("");
            setAddress("");
            setLatLong(null);
            setShowErrors(false);

            //Run on success
            onSuccess();
        }
    }, [errors]);

    useEffect(() => {
        //Issue submit
        if (submitStatus && issuedSubmit.current === false) {
            trySubmit();
            //Mark submit as issued
            issuedSubmit.current = true;
            setSubmitStatus(false);
        } else if (!submitStatus) {
            //Unmark submit
            issuedSubmit.current = false;
        }
    }, [submitStatus, setSubmitStatus]);

    return (
        <Grid container spacing={2} sx={{ minWidth: "0" }}>
            <Grid size={6}>
                <TextField
                    id="name"
                    label="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    error={showErrors && errors.name.enabled}
                    helperText={
                        showErrors && errors.name.enabled && errors.name.message
                    }
                ></TextField>
            </Grid>
            <Grid size={6}>
                <Stack>
                    <Stack direction={"row"}>
                        <TextField
                            id="address"
                            label="Address"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            error={
                                showErrors &&
                                (errors.address.enabled ||
                                    errors.latlong.enabled)
                            }
                            helperText={
                                showErrors &&
                                ((errors.address.enabled &&
                                    errors.address.message) ||
                                    (errors.latlong.enabled &&
                                        errors.latlong.message))
                            }
                        />
                        <IconButton onClick={locateAddress}>
                            <LocationPinIcon />
                        </IconButton>
                    </Stack>
                    {latlong && (
                        <Typography variant="caption">{`${latlong.lat}, ${latlong.lng}`}</Typography>
                    )}
                </Stack>
            </Grid>
        </Grid>
    );
}

export default LocationConstructor;
import { Alert, Box, Button, ButtonGroup, Paper, Stack } from "@mui/material";
import { useRef, useState } from "react";
import { kanayaText } from "../util/Misc";
import LocationConstructor from "./LocationConstructor";

const constructables = ["location", "review"] as const;
type Constructable = typeof constructables[number];
export type ConstructorProps = {
    submitStatus: boolean
    setSubmitStatus: (status: boolean) => void
    onSuccess: () => void;
}

//Holds components related to object construction (locations & reviews)
export function ConstructorContainer() {
    const [constructor, setConstructor] = useState<Constructable>("location");
    const [submitReady, setSubmitReady] = useState<boolean>(false);
    const [showAlert, setShowAlert] = useState<boolean>(false);
    
    //Show the alert
    const issueAlert = async () => {
        setShowAlert(true);
        setTimeout(() => setShowAlert(false), 5000);
    }

    return (
        <Paper
            sx={{
                padding: "1em",
            }}
        >
            <Stack spacing={3}>
                <ButtonGroup>
                    {constructables.map((type) => (
                        <Button onClick={() => setConstructor(type)}>
                            {kanayaText(type)}
                        </Button>
                    ))}
                </ButtonGroup>
                {constructor == "location" && (
                    <LocationConstructor
                        submitStatus={submitReady}
                        setSubmitStatus={setSubmitReady}
                        onSuccess={issueAlert}
                    />
                )}
                <Stack direction={"row"}>
                    {showAlert && (
                        <Alert severity="success" sx={{margin: "none"}}>
                            {`Successfully uploaded new ${constructor}!`}
                        </Alert>
                    )}
                    <Box sx={{flexGrow: "1"}}></Box>
                    <Button
                        variant="contained"
                        onClick={() => setSubmitReady(true)}
                    >
                        Submit
                    </Button>
                </Stack>
            </Stack>
        </Paper>
    );
}
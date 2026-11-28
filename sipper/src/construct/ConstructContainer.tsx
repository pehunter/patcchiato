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
} from "@mui/material";
import { useRef, useState } from "react";
import { kanayaText } from "../util/Misc";
import LocationConstructor from "./LocationConstructor";
import ConstructionIcon from "@mui/icons-material/Construction";

const constructables = ["location", "review"] as const;
type Constructable = (typeof constructables)[number];
export type ConstructorProps = {
  submitStatus: boolean;
  setSubmitStatus: (status: boolean) => void;
  onSubmit: (success: boolean) => void;
};

//Holds components related to object construction (locations & reviews)
export function ConstructorContainer() {
  const [open, setOpen] = useState<boolean>(false);
  const [constructor, setConstructor] = useState<Constructable>("location");
  const [submitReady, setSubmitReady] = useState<boolean>(false);
  const [showAlert, setShowAlert] = useState<boolean>(false);
  const [alertSuccess, setAlertSuccess] = useState<boolean>(true);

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
      <Dialog open={open} onClose={() => setOpen(false)}>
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
                onSubmit={issueAlert}
              />
            )}
            <DialogActions>
              {/* <Stack direction={"row"}> */}
              {showAlert && (
                <Alert
                  severity={alertSuccess ? "success" : "error"}
                  sx={{ margin: "none" }}
                >
                  {alertSuccess
                    ? `Successfully uploaded new ${constructor}!`
                    : `The ${constructor} could not be uploaded.`}
                </Alert>
              )}
              <Box sx={{ flexGrow: "1" }}></Box>
              <Button color="error" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setSubmitReady(true)}>Submit</Button>
              {/* </Stack> */}
            </DialogActions>
          </Stack>
        </Paper>
      </Dialog>
    </>
  );
}

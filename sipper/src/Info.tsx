import { Paper, Stack, Typography } from "@mui/material";
import Review from "./Review";

function Info() {
  return (
    <Paper sx={{ height: "100%", width: "33%" }} elevation={1}>
      <Stack>
        <Review></Review>
        <Review></Review>
      </Stack>
    </Paper>
  );
}

export default Info;

import {
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  Stack,
  Typography,
} from "@mui/material";

function Review() {
  return (
    <Card sx={{ minWidth: 275 }}>
      <CardContent>
        <Typography variant="h5">Mocha Cookie Crumble</Typography>
        {/* <Stack direction={"column"}> */}
        {/* <Stack direction={"row"}> */}
        <Chip label="Latte" size="small" />
        <Chip label="Oatmilk" size="small" />
        <Typography variant="body2">
          well meaning and kindly.
          <br />
          {'"a benevolent smile"'}
        </Typography>
        {/* </Stack> */}
        {/* </Stack> */}
      </CardContent>
      <CardActions>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
  );
}

export default Review;

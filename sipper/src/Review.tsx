import {
  Avatar,
  Button,
  Card,
  CardActionArea,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Collapse,
  Stack,
  Typography,
} from "@mui/material";
import Coffee from "@mui/icons-material/Coffee";
import Drop from "@mui/icons-material/WaterDrop";
import ReviewRating from "./ReviewRating";

export type ReviewData = {
  id: number;
  order: string;
  pictureURL: string;
  type: string;
  milk: string;
  rating: number;
  description: string;
  date: Date;
};

export type ReviewProps = ReviewData & {
  selected: boolean;
  onSelect: (id: number) => void;
};

function Review({
  id,
  order,
  pictureURL,
  type,
  milk,
  rating,
  description,
  date,
  selected,
  onSelect,
}: ReviewProps) {
  return (
    <Card
      sx={{
        minWidth: 400,
        borderLeft: "none",
        borderRight: "none",
        backgroundColor: "inherit",
      }}
      variant="outlined"
    >
      <CardActionArea sx={{ padding: "1em" }} onClick={(e) => onSelect(id)}>
        <Stack direction={"row"} sx={{ alignItems: "center" }}>
          <CardMedia
            component="img"
            image={pictureURL}
            sx={{ width: 65, height: 65 }}
          />
          <CardContent>
            <Typography variant="h5">{order}</Typography>
            {/* <Stack spacing={1} direction={"row"}>
              <Chip label={type} size="small" icon={<Coffee />} />
              <Chip label={milk} size="small" icon={<Drop />} />
            </Stack> */}

            <Stack spacing={1} direction={"row"}>
              <ReviewRating score={rating} />
            </Stack>
          </CardContent>
        </Stack>
        <Collapse in={selected}>
          <CardContent sx={{ display: "flex", flexDirection: "column" }}>
            <Typography variant="body2">{description}</Typography>
            <Typography variant="caption" sx={{ alignSelf: "flex-end" }}>
              {date.toDateString()}
            </Typography>
          </CardContent>
        </Collapse>
      </CardActionArea>
    </Card>
  );
}

export default Review;

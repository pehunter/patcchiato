import {
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Collapse,
  Stack,
  Typography,
} from "@mui/material";
import ReviewRating from "./ReviewRating";
import type { ReviewData } from "../access/ReviewData";
import { kanayaText } from "../util/Misc";

export type ReviewProps = ReviewData & {
  selected: boolean;
  onSelect: (id: number) => void;
};

function Review({
  id,
  order,
  picture_url,
  coffee_type,
  milk,
  temp,
  rating,
  description,
  date,
  selected,
  onSelect,
}: ReviewProps) {
  
  return (
      <Card>
          <CardActionArea sx={{ padding: "1em" }} onClick={(_) => onSelect(id)}>
              <Stack direction={"row"} sx={{ alignItems: "center" }}>
                  <CardMedia
                      component="img"
                      image={picture_url}
                      sx={{ width: 65, height: 65 }}
                  />
                  <CardContent>
                      <Typography variant="h5">{kanayaText(`${order} ${coffee_type}`)}</Typography>
                      <Typography variant="caption">{kanayaText(`${temp} with ${milk}`)}</Typography>
                      <Stack spacing={1} direction={"row"} sx={{marginTop: "0.5em"}}>
                          <ReviewRating score={rating} />
                      </Stack>
                  </CardContent>
              </Stack>
              <Collapse in={selected}>
                  <CardContent
                      sx={{ display: "flex", flexDirection: "column" }}
                  >
                      <Typography variant="body2">{description}</Typography>
                      <Typography
                          variant="caption"
                          sx={{ alignSelf: "flex-end" }}
                      >
                          {date.toDateString()}
                      </Typography>
                  </CardContent>
              </Collapse>
          </CardActionArea>
      </Card>
  );
}

export default Review;

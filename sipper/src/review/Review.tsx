import {
    Card,
    CardActionArea,
    CardContent,
    CardMedia,
    Collapse,
    Rating,
    Stack,
    Typography,
} from "@mui/material";
import type { ReviewData } from "../access/ReviewData";
import { kanayaText } from "../util/Misc";

export type ReviewProps = {
    review: ReviewData;
    selected: boolean;
    onSelect: (id: string) => void;
};

function Review({ review, selected, onSelect }: ReviewProps) {
    return (
        <Card>
            <CardActionArea
                sx={{ padding: "1em" }}
                onClick={(_) => onSelect(review.id)}
            >
                <Stack direction={"row"} sx={{ alignItems: "center" }}>
                    <CardMedia
                        component="img"
                        image={review.picture_url}
                        sx={{ width: 65, height: 65 }}
                    />
                    <CardContent>
                        <Typography variant="h5">
                            {kanayaText(review.order)}
                        </Typography>
                        <Typography variant="caption">
                            {kanayaText(`${review.temp} with ${review.milk}`)}
                        </Typography>
                        <br />
                        <Rating
                            name="read-only"
                            readOnly={true}
                            value={review.rating / 20}
                        />
                    </CardContent>
                </Stack>
                <Collapse in={selected}>
                    <CardContent
                        sx={{ display: "flex", flexDirection: "column" }}
                    >
                        <Typography variant="body2">
                            {review.description}
                        </Typography>
                        <Typography
                            variant="caption"
                            sx={{ alignSelf: "flex-end" }}
                        >
                            {review.date.toDateString()}
                        </Typography>
                    </CardContent>
                </Collapse>
            </CardActionArea>
        </Card>
    );
}

export default Review;

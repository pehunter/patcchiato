import Star from "@mui/icons-material/StarRounded";
import EmptyStar from "@mui/icons-material/StarBorderRounded";
import { Stack } from "@mui/material";

function ReviewRating({ score }: { score: number }) {
  //Restrict score to 0-100
  const clampedScore = Math.min(100, Math.max(0, score));

  return (
    <Stack direction={"row"} spacing={0}>
      {[10, 30, 50, 70, 90].map((threshold) =>
        threshold <= clampedScore ? <Star color="secondary" /> : <EmptyStar color="disabled" />,
      )}
    </Stack>
  );
}

export default ReviewRating;

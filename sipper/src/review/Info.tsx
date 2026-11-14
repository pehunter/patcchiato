import { Box, Button, Paper, Stack, Typography } from "@mui/material";
import Review, { type ReviewData } from "../review/Review";
import { useCallback, useContext, useState } from "react";
import { ModeContext } from "../util/ModeProvider";

//Contains reviews for a specific cafe
function Info({ reviews }: { reviews: ReviewData[] }) {
  const { mode, setMode } = useContext(ModeContext);
  //Currently expanded card
  const [activeCard, setActiveCard] = useState<number>(-1);

  //Handles opening/closing a card
  const newCardSelected = (id: number) => {
    if (id === activeCard) {
      setActiveCard(-1);
    } else {
      setActiveCard(id);
    }
  };

  const hideReviews = useCallback((e) => {
    setMode("map");
  }, []);

  //Only render this if in review mode
  return (
    mode == "review" && (
      <Paper sx={{ height: "100%", width: "30%" }} elevation={1}>
        <Stack direction="row" sx={{ height: "100%" }}>
          <Stack
            direction="column"
            sx={{ borderRight: "1px solid rgba(255, 255, 255, 0.12)" }}
          >
            <Button size="small" onClick={hideReviews}>
              T
            </Button>
            <Box sx={{ flexGrow: "1" }}></Box>
          </Stack>
          <Stack direction="column">
            <Typography variant="h6" align="center" sx={{ padding: "0.5em" }}>
              Reviews
            </Typography>
            {reviews.map((review) => (
              <Review
                {...review}
                onSelect={newCardSelected}
                selected={activeCard == review.id}
              />
            ))}
          </Stack>
        </Stack>
      </Paper>
    )
  );
}

export default Info;

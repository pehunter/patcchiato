import { Box, Button, IconButton, Paper, Stack, Typography } from "@mui/material";
import Review from "../review/Review";
import React, { useCallback, useContext, useState } from "react";
import { ModeContext } from "../util/ModeProvider";
import { DataContext } from "../util/DataProvider";
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

//Contains reviews for a specific cafe
function Info() {
  const { mode, setMode } = useContext(ModeContext);
  //Currently expanded card
  const [activeCard, setActiveCard] = useState<number>(-1);
  //Last loaded reviews
  const {reviews, activeLocation} = useContext(DataContext);

  //Handles opening/closing a card
  const newCardSelected = (id: number) => {
    if (id === activeCard) {
      setActiveCard(-1);
    } else {
      setActiveCard(id);
    }
  };

  const hideReviews = useCallback((_: React.MouseEvent<HTMLButtonElement>) => {
    setMode("map");
  }, []);

  console.log(mode);
  //Only render this if in review mode
  return (
      mode == "review" && (
          <Paper sx={{ height: "100%", width: "30%" }}>
              <Stack direction="row" sx={{ height: "100%" }}>
                  <Stack
                      direction="column"
                      sx={{
                          borderRight: "1px solid rgba(255, 255, 255, 0.12)",
                      }}
                  >
                      <IconButton size="small" onClick={hideReviews}>
                          <ChevronRightIcon />
                      </IconButton>
                      <Box sx={{ flexGrow: "1" }}></Box>
                  </Stack>
                  <Stack direction="column" sx={{ flexGrow: 1 }}>
                      <Typography
                          variant="h6"
                          align="center"
                          sx={{ padding: "0.5em" }}
                      >
                          {activeLocation?.name ?? ""}
                      </Typography>
                      <Box sx={{ overflow: "scroll" }}>
                          {reviews &&
                              reviews.map((review) => (
                                  <Review
                                      {...review}
                                      onSelect={newCardSelected}
                                      selected={activeCard == review.id}
                                  />
                              ))}
                      </Box>
                  </Stack>
              </Stack>
          </Paper>
      )
  );
}

export default Info;

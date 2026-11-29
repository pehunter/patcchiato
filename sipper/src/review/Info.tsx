import {
  Box,
  Button,
  Dialog,
  IconButton,
  Paper,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import Review from "../review/Review";
import React, { useCallback, useContext, useState } from "react";
import { ModeContext } from "../util/ModeProvider";
import { DataContext } from "../util/DataProvider";

//Contains reviews for a specific cafe
function Info() {
  //Currently expanded card
  const [activeCard, setActiveCard] = useState<number>(-1);
  //Last loaded reviews
  const { reviews, activeLocation } = useContext(DataContext);

  //Handles opening/closing a card
  const newCardSelected = (id: number) => {
    if (id === activeCard) {
      setActiveCard(-1);
    } else {
      setActiveCard(id);
    }
  };


      return (
          <>
              <Typography variant="h6" align="center" sx={{ padding: "0.5em" }}>
                  {activeLocation?.name ?? ""}
              </Typography>
              <Box sx={{ width: "100%", overflowY: "auto" }}>
                  {reviews &&
                      reviews.map((review) => (
                          <Review
                              {...review}
                              onSelect={newCardSelected}
                              selected={activeCard == review.id}
                          />
                      ))}
              </Box>
          </>
      );
}

export default Info;

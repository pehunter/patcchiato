import { Paper, Stack, Typography } from "@mui/material";
import Review, { type ReviewData, type ReviewProps } from "./Review";
import { useState } from "react";

function Info() {
  const [activeCard, setActiveCard] = useState<number>(-1);

  const newCardSelected = (id: number) => {
    if (id === activeCard) {
      setActiveCard(-1);
    } else {
      setActiveCard(id);
    }
  };
  const cardHolder: Partial<ReviewData> = {
    order: "Mocha Cookie Crumble",
    description: `It'll be a Wednesday And I'll be going in this coffee shop Hear
              the barista call an oat milk latte and your name And I look up
              from my phone And think there's no chance it's you, but it is
              You'll say, "Hi", I'll say, "Hi, how are you?" You'll say, "How's
              your family? How's your sister?" I'll say, "Shannon's being
              Shannon" After a minute of nonsensical chatter, you'll say "Well,
              this was really nice, maybe we should do this on purpose sometime`,
    milk: "Oatmilk",
    type: "Latte",
    rating: 60,
    date: new Date(),
    pictureURL: "/public/favicon.svg",
  };
  return (
    <Paper sx={{ height: "100%", width: "30%" }} elevation={1}>
      <Stack>
        <Review
          id={0}
          {...cardHolder}
          selected={activeCard == 0}
          onSelect={newCardSelected}
        />
        <Review
          id={1}
          {...cardHolder}
          selected={activeCard == 1}
          onSelect={newCardSelected}
        ></Review>
        <Review
          id={2}
          {...cardHolder}
          selected={activeCard == 2}
          onSelect={newCardSelected}
        />
      </Stack>
    </Paper>
  );
}

export default Info;

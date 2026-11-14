import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import LocationMap from "./map/Map";
import Info from "./review/Info";
import { Base, Layer } from "./util/Layer";
import { useCallback, useState } from "react";
import SearchBar from "./search/SearchBar";
import { type ReviewData } from "./review/Review";
import ModeProvider from "./util/ModeProvider";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
  },
});

const temp: (id: number) => ReviewData = (id) => ({
  id,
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
});

function App() {
  const [review, setReview] = useState<ReviewData[]>([
    temp(4),
    temp(1),
    temp(3),
  ]);

  const resultSelected = useCallback((id: number) => {
    console.log(`Result ID selected: ${id}`);
  }, []);

  return <LocationMap />;
  {
    /* <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <ModeProvider>
        <Base>
          <Layer>
            <LocationMap />
          </Layer>

          <Layer alignment="left" z={2}>
            <SearchBar resultSelect={resultSelected} />
          </Layer>

          <Layer alignment="right" z={3}>
            <Info reviews={review} />
          </Layer>
        </Base>
      </ModeProvider>
    </ThemeProvider> */
  }
}

export default App;

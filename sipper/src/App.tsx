import {
  Box,
  createTheme,
  CssBaseline,
  ThemeProvider,
  Typography,
} from "@mui/material";
import LocationMap from "./map/Map";
import Info from "./review/Info";
import { Base, Layer } from "./util/Layer";
import { useState } from "react";
import SearchBar from "./search/SearchBar";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
  },
});

export type UIMode = 'map' | 'review' | 'search'

function App() {
  const [mode, setMode] = useState<UIMode>('review');

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Base>
        <Layer>
          <LocationMap />
        </Layer>
        
        <Layer alignment="left" z={2}>
          <SearchBar/>
        </Layer>

        <Layer alignment="right" z={3}>
          <Info mode={mode}/>
        </Layer>
      </Base>
    </ThemeProvider>
  );
}

export default App;

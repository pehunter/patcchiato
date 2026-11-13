import {
  Box,
  createTheme,
  CssBaseline,
  ThemeProvider,
  Typography,
} from "@mui/material";
import LocationMap from "./Map";
import Info from "./Info";
import { Base, Layer } from "./util/Layer";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
  },
});

function App() {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Base>
        <Layer>
          <LocationMap />
        </Layer>

        <Layer alignment="right">
          <Info />
        </Layer>
      </Base>
    </ThemeProvider>
  );
}

export default App;

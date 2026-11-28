import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import LocationMap from "./map/Map";
import Info from "./review/Info";
import { Base, Blocker, Layer } from "./util/Layer";
import SearchBar from "./search/SearchBar";
import ModeProvider from "./util/ModeProvider";
import DataProvider from "./util/DataProvider";
import { ConstructorContainer } from "./construct/ConstructContainer";

const darkTheme = createTheme({
    palette: {
        mode: "dark",
    },
    typography: {
        caption: {
            color: "rgb(195, 195, 195)"
        }
    },
    components: {
        MuiPaper: {
            defaultProps: {
                square: true,
                elevation: 0
            },
        },
        MuiCard: {
            defaultProps: {
                variant: "outlined"
            },
            styleOverrides: {
                root: {
                    backgroundColor: "inherit",
                    borderLeft: "none",
                    borderRight: "none"
                }
            }
        },
        MuiAlert: {
            styleOverrides: {
                root: {
                    padding: "0px"
                }
            }
        }
    },
});

function App() {
  return (
      <ThemeProvider theme={darkTheme}>
          <CssBaseline />
          <ModeProvider>
              <DataProvider>
                  <Base>
                      <Layer>
                          <LocationMap />
                      </Layer>

                      <Layer alignment="left" z={2}>
                          <SearchBar />
                      </Layer>

                      <Layer alignment="right" z={3}>
                          <Info />
                      </Layer>
                      
                      <Layer alignment="left" z={4}>
                        <Blocker/>
                      </Layer>

                      <Layer alignment="center" z={5}>
                        <ConstructorContainer/>
                      </Layer>
                  </Base>
              </DataProvider>
          </ModeProvider>
      </ThemeProvider>
  ); 
  
}

export default App;

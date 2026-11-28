import { createTheme, CssBaseline, Stack, ThemeProvider } from "@mui/material";
import LocationMap from "./map/Map";
import Info from "./review/Info";
import { Base, Blocker, Layer } from "./util/Layer";
import SearchBar from "./search/SearchBar";
import ModeProvider from "./util/ModeProvider";
import DataProvider from "./util/DataProvider";
import { ConstructorContainer } from "./construct/ConstructContainer";
import LocateSelf from "./search/LocateSelf";
import LocationProvider from "./util/LocationProvider";

const darkTheme = createTheme({
    palette: {
        mode: "dark",
    },
    typography: {
        caption: {
            color: "rgb(195, 195, 195)",
        },
    },
    components: {
        MuiPaper: {
            defaultProps: {
                square: true,
                elevation: 0,
            },
        },
        MuiCard: {
            defaultProps: {
                variant: "outlined",
            },
            styleOverrides: {
                root: {
                    backgroundColor: "inherit",
                    borderLeft: "none",
                    borderRight: "none",
                },
            },
        },
        MuiAlert: {
            styleOverrides: {
                root: {
                    padding: "0px",
                },
            },
        },
        MuiButton: {
            defaultProps: {
                variant: "text",
            },
        },
    },
});

function App() {
    return (
        <ThemeProvider theme={darkTheme}>
            <CssBaseline />
            <ModeProvider>
                <DataProvider>
                    <LocationProvider>
                        <Base>
                            <Layer>
                                <LocationMap />
                            </Layer>

                            <Layer alignment="left" z={2}>
                                {/* Top bar elements */}
                                <Stack
                                    sx={{
                                        margin: "12px",
                                        marginLeft: "3.5em",
                                        width: "30vh",
                                    }}
                                    direction={"row"}
                                    spacing={2}
                                >
                                    <SearchBar />
                                    <LocateSelf />
                                </Stack>
                            </Layer>

                            <Layer alignment="bottom" z={5}>
                                <Stack
                                    sx={{
                                        margin: "12px",
                                    }}
                                    direction={"row"}
                                >
                                    <ConstructorContainer />
                                </Stack>
                            </Layer>

                            <Layer alignment="right" z={3}>
                                <Info />
                            </Layer>
                        </Base>
                    </LocationProvider>
                </DataProvider>
            </ModeProvider>
        </ThemeProvider>
    );
}

export default App;

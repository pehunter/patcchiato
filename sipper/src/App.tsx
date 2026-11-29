import { BottomNavigation, BottomNavigationAction, Box, createTheme, CssBaseline, Grid, Stack, ThemeProvider, Typography } from "@mui/material";
import LocationMap from "./map/Map";
import Info from "./review/Info";
import { Base, Blocker, Layer } from "./util/Layer";
import SearchBar from "./search/SearchBar";
import ModeProvider from "./util/ModeProvider";
import DataProvider from "./util/DataProvider";
import { ConstructorContainer } from "./construct/ConstructContainer";
import LocateSelf from "./search/LocateSelf";
import LocationProvider from "./util/LocationProvider";
import MapIcon from '@mui/icons-material/Map';
import FeedIcon from '@mui/icons-material/Feed';
import Review from "./review/Review";
import InfoContainer from "./review/InfoContainer";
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
        MuiDialog: {
            defaultProps: {
                slotProps: {
                    paper: {
                        elevation: 0,
                        square: true
                    }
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
                    <LocationProvider>
                        <Stack direction={"row"}>
                            <Base>
                                <Layer alignment="left" z={2}>
                                    <Stack
                                        sx={{
                                            height: "100%",
                                            width: "100%",
                                            pointerEvents: "none",
                                            "& *": {
                                                pointerEvents: "all",
                                            },
                                        }}
                                    >
                                        <Stack
                                            sx={{
                                                margin: "12px",
                                                [darkTheme.breakpoints.up(
                                                    "sm",
                                                )]: {
                                                    width: "30vh",
                                                },
                                            }}
                                            direction={"row"}
                                            spacing={2}
                                        >
                                            <SearchBar />
                                        </Stack>

                                        <Box
                                            sx={{
                                                flexGrow: "1",
                                                pointerEvents: "none",
                                                "& *": {
                                                    pointerEvents: "all",
                                                },
                                            }}
                                        />

                                        <Stack
                                            sx={{
                                                margin: "12px",
                                                pointerEvents: "none",
                                                "& *": {
                                                    pointerEvents: "all",
                                                },
                                            }}
                                            direction={"row"}
                                            spacing={2}
                                        >
                                            <ConstructorContainer />
                                            <LocateSelf />
                                        </Stack>
                                        {/*                                     <BottomNavigation showLabels>
                                        <BottomNavigationAction
                                            label="Map"
                                            icon={<MapIcon />}
                                        />
                                        <BottomNavigationAction
                                            label="Reviews"
                                            icon={<FeedIcon />}
                                        />
                                    </BottomNavigation> */}
                                    </Stack>
                                    <InfoContainer />
                                </Layer>
                                <Layer alignment="left" z={1}>
                                    <LocationMap />
                                </Layer>
                            </Base>
                        </Stack>

                        {/* <Base> */}
                        {/* <Layer>
                                    <LocationMap />
                                </Layer> */}

                        {/*<Layer alignment="left" z={2}>
<Stack
                                        sx={{
                                            margin: "12px",
                                            [darkTheme.breakpoints.up("sm")]: {
                                                width: "30vh",
                                            },
                                            [darkTheme.breakpoints.down("sm")]:
                                                {
                                                    width: "100%",
                                                },
                                        }}
                                        direction={"row"}
                                        spacing={2}
                                    >
                                        <SearchBar />
                                    </Stack>
                                </Layer>

                                <Layer alignment="bottom" z={5}>
                                    <Stack
                                        sx={{
                                            margin: "12px",
                                        }}
                                        direction={"row"}
                                        spacing={2}
                                    >
                                        <ConstructorContainer />
                                        <LocateSelf />
                                    </Stack>
                                </Layer>

                                <Layer alignment="right" z={3}>
                                    <Info />
                                </Layer> */}
                        {/* </Base> */}
                    </LocationProvider>
                </DataProvider>
            </ModeProvider>
        </ThemeProvider>
    );
}

export default App;

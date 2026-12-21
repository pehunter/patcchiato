import { Box, CssBaseline, Stack, ThemeProvider } from "@mui/material";
import LocationMap from "./map/Map";
import { Base, Layer } from "./util/Layer";
import SearchBar from "./search/SearchBar";
import ModeProvider from "./util/ModeProvider";
import DataProvider from "./util/DataProvider";
import { ConstructorContainer } from "./construct/ConstructContainer";
import LocateSelf from "./search/LocateSelf";
import LocationProvider from "./util/LocationProvider";
import InfoContainer from "./review/InfoContainer";
import LocationFailed from "./map/LocationFailed";
import { darkTheme } from "./util/Theme";
import { AuthProvider, type AuthProviderProps } from "react-oidc-context";
import env from "./util/Injected";

//Configure cognito oauth
const cognitoAuthConfig: AuthProviderProps = {
    authority: env.identity_url,
    client_id: env.client_id,
    redirect_uri: "https://d9s5j1n3xqdui.cloudfront.net",//window.location.href,
    response_type: "code",
    scope: "email openid"
}
function App() {
    
    return (
        <AuthProvider {...cognitoAuthConfig}>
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
                                                        width: "40dvh",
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
                                        </Stack>
                                        <InfoContainer />
                                        <LocationFailed />
                                    </Layer>
                                    <Layer alignment="left" z={1}>
                                        <LocationMap />
                                    </Layer>
                                </Base>
                            </Stack>
                        </LocationProvider>
                    </DataProvider>
                </ModeProvider>
            </ThemeProvider>
        </AuthProvider>
    );
}

export default App;

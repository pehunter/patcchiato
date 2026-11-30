import {
    Button,
    Paper,
    Stack,
    styled,
    TextField,
} from "@mui/material";
import { useContext, useEffect, useState } from "react";
import { ModeContext } from "../util/ModeProvider";
import { DataContext } from "../util/DataProvider";

const ResultButton = styled(Button)({
    textTransform: "none",
    justifyContent: "flex-start",
    padding: "0.25em",
});

function SearchBar() {
    const [term, setTerm] = useState<string>("");
    const { mode, setMode } = useContext(ModeContext);
    const { searchLocations, setLocation, locations, activeLocation } =
        useContext(DataContext);

    useEffect(() => {
        searchLocations({ name: term });
    }, [term]);

    return (
        <Paper
            sx={{
                padding: "1em",
                height: "min-content",
                flexGrow: "1",
            }}
        >
            <TextField
                variant="standard"
                fullWidth
                value={term}
                onChange={(e) => setTerm(e.target.value)}
                onClick={(_) => setMode("search")}
            />
            {mode === "search" && locations && locations.length > 0 && (
                <Stack sx={{ padding: "1em" }}>
                    {locations
                        .slice(0, Math.min(8, locations.length))
                        .map((result) => (
                            <ResultButton
                                onClick={() => {
                                    setLocation(result);
                                    setMode("review");
                                }}
                                color={
                                    activeLocation &&
                                    activeLocation.id === result.id
                                        ? "primary"
                                        : "inherit"
                                }
                            >
                                {result.name}
                            </ResultButton>
                        ))}
                </Stack>
            )}
        </Paper>
    );
}

export default SearchBar;

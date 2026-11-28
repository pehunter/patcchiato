import { Button, Paper, Stack, styled, TextField, Typography } from "@mui/material";
import { useCallback, useContext, useEffect, useState } from "react";
import { ModeContext } from "../util/ModeProvider";
import { DataContext } from "../util/DataProvider";

const ResultButton = styled(Button)({
    textTransform: "none",
    justifyContent: "flex-start",
    padding: "0.25em",
});

function SearchBar() {
    const [term, setTerm] = useState<string>("");
    const {mode, setMode} = useContext(ModeContext);
    const {searchLocations, setLocation, locations, activeLocation} = useContext(DataContext);

    useEffect(() => {
        searchLocations({ name: term });
    }, [term]);

    return (
        <Paper
            sx={{
                margin: "12px",
                marginLeft: "3.5em",
                padding: "1em",
                height: locations && locations.length > 0 ? "min-content" : "60px",
                width: "20%",
            }}
        >
            <TextField
                variant="standard"
                fullWidth
                value={term}
                onChange={(e) => setTerm(e.target.value)}
            />
            {locations && locations.length > 0 && (
                <Stack sx={{ padding: "1em" }}>
                    {locations.map((result) => (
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

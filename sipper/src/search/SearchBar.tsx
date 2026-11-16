import {
  Button,
  Paper,
  Stack,
  styled,
  TextField,
  Typography,
} from "@mui/material";
import { useCallback } from "react";

const ResultButton = styled(Button)({
  textTransform: "none",
  justifyContent: "flex-start",
  padding: "0.25em",
  color: "inherit",
});

type SearchResult = {
  id: number;
  name: string;
};

function SearchBar({ resultSelect }: { resultSelect: (id) => void }) {
  const results: SearchResult[] = [
    {
      id: 0,
      name: "Cafe 1",
    },
    {
      id: 1,
      name: "Cafe 2",
    },
    {
      id: 2,
      name: "Cafe 3",
    },
  ];

  return (
    <Paper
      sx={{
        margin: "0.5em",
        marginLeft: "3.5em",
        padding: "0.5em",
        borderRadius: "20px",
        height: "min-content",
        width: "20%",
      }}
    >
      <TextField variant="standard" fullWidth />
      <Stack sx={{ padding: "1em" }}>
        {results.map((result) => (
          <ResultButton onClick={() => resultSelect(result.id)}>
            {result.name}
          </ResultButton>
        ))}
      </Stack>
    </Paper>
  );
}

export default SearchBar;

import { Button, Paper, Stack, styled, TextField, Typography } from "@mui/material";

const ResultButton = styled(Button)({
    textTransform: 'none',
    justifyContent: 'flex-start',
    padding: '0.25em',
    color: 'inherit'
});

type SearchResult = {
    id: number;
    name: string;
}

function SearchBar() {
    return (
      <Paper
        sx={{
          margin: "2em",
          padding: "0.5em",
          borderRadius: "20px",
          height: "min-content",
          width: "20%"
        }}
      >
        <TextField
          variant="standard"
          fullWidth
        />
        <Stack sx={{padding: '1em'}} >
            <ResultButton>A clickable cafe</ResultButton>
            <ResultButton>A clickable cafe</ResultButton>
            <ResultButton>A clickable cafe</ResultButton>
            <ResultButton>A clickable cafe</ResultButton>
        </Stack>
      </Paper>
    );
}

export default SearchBar;
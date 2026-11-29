import { useMediaQuery, useTheme } from "@mui/material";
import { createContext, useState } from "react";

type UIMode = "map" | "review" | "search";

type UseStateReturn = ReturnType<typeof useState<UIMode>>;
type ModeContextType = {
  mode: UseStateReturn[0];
  setMode: UseStateReturn[1];
};

export const ModeContext = createContext<ModeContextType>({
  mode: "map",
  setMode: () => {},
});

const ModeProvider = ({ children }: { children: React.ReactNode }) => {
  const [mode, setMode] = useState<UIMode | undefined>("map");

  return (
    <ModeContext.Provider value={{ mode, setMode }}>
      {children}
    </ModeContext.Provider>
  );
};

export default ModeProvider;

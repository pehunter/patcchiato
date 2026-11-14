import { createContext, useState } from "react";

type UIMode = "map" | "review" | "search";

type UseStateReturn = ReturnType<typeof useState<UIMode>>;
type ModeContextType = {
  mode: UseStateReturn[0];
  setMode: UseStateReturn[1];
};

export const ModeContext = createContext<ModeContextType>({
  mode: "review",
  setMode: null,
});

const ModeProvider = ({ children }: { children: React.ReactNode }) => {
  const [mode, setMode] = useState<UIMode>("review");
  return (
    <ModeContext.Provider value={{ mode, setMode }}>
      {children}
    </ModeContext.Provider>
  );
};

export default ModeProvider;

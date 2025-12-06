import { createContext, useContext } from "react";

interface FlyItemContextValue {
  isOpen: boolean;
  toggle: () => void;
}

export const FlyItemContext = createContext<FlyItemContextValue | null>(null);

export const useFlyItemContext = () => {
  const context = useContext(FlyItemContext);
  if (!context) {
    throw new Error("FlyItemContext must be used within a FlyItemProvider");
  }
  return context;
};

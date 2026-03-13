import React, { createContext, useContext, useState } from "react";

export interface Developer {
  name: string;
  expertise: string;
  bio: string;
}

interface DeveloperContextType {
  developers: Developer[];
  addDeveloper: (dev: Developer) => void;
}

const DeveloperContext = createContext<DeveloperContextType | undefined>(undefined);

export const DeveloperProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [developers, setDevelopers] = useState<Developer[]>([]);

  const addDeveloper = (dev: Developer) => {
    setDevelopers((prev) => [...prev, dev]);
  };

  return (
    <DeveloperContext.Provider value={{ developers, addDeveloper }}>
      {children}
    </DeveloperContext.Provider>
  );
};

export const useDevelopers = () => {
  const context = useContext(DeveloperContext);
  if (!context) {
    throw new Error("useDevelopers must be used within a DeveloperProvider");
  }
  return context;
};

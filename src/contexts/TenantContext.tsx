import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Organization } from "@/types";

interface TenantContextType {
  currentOrg: Organization | null;
  setCurrentOrg: (org: Organization | null) => void;
}

const TenantContext = createContext<TenantContextType | undefined>(undefined);

export const TenantProvider = ({ children }: { children: ReactNode }) => {
  const [currentOrg, setCurrentOrg] = useState<Organization | null>(null);

  useEffect(() => {
    // Load from session storage
    const stored = sessionStorage.getItem("current_org");
    if (stored) {
      setCurrentOrg(JSON.parse(stored));
    }
  }, []);

  const handleSetCurrentOrg = (org: Organization | null) => {
    setCurrentOrg(org);
    if (org) {
      sessionStorage.setItem("current_org", JSON.stringify(org));
    } else {
      sessionStorage.removeItem("current_org");
    }
  };

  return (
    <TenantContext.Provider value={{ currentOrg, setCurrentOrg: handleSetCurrentOrg }}>
      {children}
    </TenantContext.Provider>
  );
};

export const useTenant = () => {
  const context = useContext(TenantContext);
  if (!context) {
    throw new Error("useTenant must be used within TenantProvider");
  }
  return context;
};

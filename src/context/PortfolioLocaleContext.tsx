"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Locale = "en" | "tr";

interface PortfolioLocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

const PortfolioLocaleContext = createContext<PortfolioLocaleContextValue>({
  locale: "en",
  setLocale: () => {},
});

export function PortfolioLocaleProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
  };

  return (
    <PortfolioLocaleContext.Provider value={{ locale, setLocale }}>
      {children}
    </PortfolioLocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(PortfolioLocaleContext);
}

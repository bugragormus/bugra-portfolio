"use client";

import React, { createContext, useCallback, useContext, useRef, useState } from "react";
import { portfolioData, type CategoryId, type Lang, type ViewMode } from "@/data/data";
import { getDictionary } from "@/data/dictionaries";

interface DraftState {
  name: string;
  email: string;
  message: string;
}

interface PortfolioContextValue {
  mode: ViewMode;
  setMode: (mode: ViewMode) => void;
  toggleMode: () => void;
  category: CategoryId;
  setCategory: (category: CategoryId) => void;
  query: string;
  setQuery: (query: string) => void;
  clearFilters: () => void;
  labValues: number[];
  setLabValue: (index: number, value: number) => void;
  resetLab: () => void;
  draft: DraftState;
  setDraftField: (field: keyof DraftState, value: string) => void;
  paletteOpen: boolean;
  setPaletteOpen: (open: boolean) => void;
  toast: string;
  showToast: (message: string) => void;
  copyEmail: (lang: Lang) => Promise<void>;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ViewMode>("recruiter");
  const [category, setCategory] = useState<CategoryId>("all");
  const [query, setQuery] = useState("");
  const [labValues, setLabValues] = useState<number[]>(() => [...portfolioData.lab.defaults]);
  const [draft, setDraft] = useState<DraftState>({ name: "", email: "", message: "" });
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const toggleMode = useCallback(() => {
    setMode((prev) => (prev === "recruiter" ? "engineer" : "recruiter"));
  }, []);

  const clearFilters = useCallback(() => {
    setCategory("all");
    setQuery("");
  }, []);

  const setLabValue = useCallback((index: number, value: number) => {
    setLabValues((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  }, []);

  const resetLab = useCallback(() => {
    setLabValues([...portfolioData.lab.defaults]);
  }, []);

  const setDraftField = useCallback((field: keyof DraftState, value: string) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
  }, []);

  const showToast = useCallback((message: string) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setToast(message);
    timerRef.current = setTimeout(() => setToast(""), 3500);
  }, []);

  const copyEmail = useCallback(
    async (lang: Lang) => {
      const t = getDictionary(lang);
      try {
        await navigator.clipboard.writeText(portfolioData.email);
        showToast(t.contact.copied);
      } catch {
        const input = document.createElement("textarea");
        input.value = portfolioData.email;
        input.style.position = "fixed";
        input.style.top = "0";
        document.body.appendChild(input);
        input.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(input);
        if (ok) {
          showToast(t.contact.copied);
        } else {
          window.prompt(t.contact.fail, portfolioData.email);
        }
      }
    },
    [showToast]
  );

  return (
    <PortfolioContext.Provider
      value={{
        mode,
        setMode,
        toggleMode,
        category,
        setCategory,
        query,
        setQuery,
        clearFilters,
        labValues,
        setLabValue,
        resetLab,
        draft,
        setDraftField,
        paletteOpen,
        setPaletteOpen,
        toast,
        showToast,
        copyEmail,
      }}
    >
      {children}
      <div role="status" id="toast" aria-live="polite">
        {toast}
      </div>
    </PortfolioContext.Provider>
  );
}

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error("usePortfolio must be used within PortfolioProvider");
  return ctx;
}

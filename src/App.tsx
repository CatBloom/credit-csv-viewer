import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "./components/AppShell";
import { loadAppData } from "./lib/csv";
import type { AppData } from "./lib/types";
import { DetailPage } from "./pages/DetailPage";
import { MerchantPage } from "./pages/MerchantPage";
import { YearlyPage } from "./pages/YearlyPage";

const THEME_STORAGE_KEY = "credit-csv-theme";

const getInitialTheme = (): "light" | "dark" => {
  if (typeof window === "undefined") {
    return "light";
  }

  const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
  return storedTheme === "dark" ? "dark" : "light";
};

const App = () => {
  const [theme, setTheme] = useState<"light" | "dark">(getInitialTheme);
  const [data, setData] = useState<AppData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    loadAppData()
      .then((result) => {
        setData(result);
      })
      .catch((loadError: unknown) => {
        setError(loadError instanceof Error ? loadError.message : "不明なエラー");
      });
  }, []);

  return (
    <AppShell
      theme={theme}
      onThemeToggle={() => setTheme((current) => (current === "light" ? "dark" : "light"))}
    >
      {error ? <div className="error-panel">{error}</div> : null}
      {!error && !data ? <div className="loading-panel">読み込み中...</div> : null}
      {data ? (
        <Routes>
          <Route path="/" element={<DetailPage data={data} />} />
          <Route path="/yearly" element={<YearlyPage data={data} />} />
          <Route path="/merchant/:merchant" element={<MerchantPage data={data} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      ) : null}
    </AppShell>
  );
};

export default App;

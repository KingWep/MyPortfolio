import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import AppRouter from "./routes/AppRouter";

export default function App() {
  const { i18n } = useTranslation();

  // Sync <html lang="..."> so CSS :lang(km) selector auto-applies
  // Kantumruy Pro font + 1.85 line-height to all Khmer text.
  useEffect(() => {
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return <AppRouter />;
}
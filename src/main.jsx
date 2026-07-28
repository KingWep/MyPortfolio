import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { ThemeProvider } from "./components/providers/ThemeProvider";
import App from "./App";
import "./styles/global.css";
import "./lib/i18n";

ReactDOM.createRoot(document.getElementById("root")).render(
  <ThemeProvider>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </ThemeProvider>
);
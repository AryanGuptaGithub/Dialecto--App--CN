import "./styles.css";
import { Navbar } from "./Navbar";
import { Home } from "./Home";
import { ThemeContextProvider, ThemeContext } from "./themeContext";
import { LanguageContextProvider } from "./languageContext";
import { useContext } from "react";

function AppContent() {
  // Now this is inside the provider, so useContext works!
  const { theme, setTheme } = useContext(ThemeContext);
  console.log(theme);

  return (
    <div className={`App ${theme}`}>
      <Navbar />
      <Home />
    </div>
  );
}

export default function App() {
  return (
    <ThemeContextProvider>
      <LanguageContextProvider>
        <AppContent />
      </LanguageContextProvider>
    </ThemeContextProvider>
  );
}
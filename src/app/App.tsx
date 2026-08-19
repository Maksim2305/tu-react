import "./styles/index.scss";
import { useTheme } from "./provider/themeProvider";
import { AppRouter } from "./provider/router";
import { Navbar } from "@/widget/Navbar";

const App = () => {
  const { theme } = useTheme();

  return (
    <div className={`app ${theme}`}>
      <Navbar />
      <AppRouter />
    </div>
  );
};

export default App;

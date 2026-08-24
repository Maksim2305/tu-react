import "./styles/index.scss";
import { useTheme } from "./provider/themeProvider";
import { AppRouter } from "./provider/router";
import { Navbar } from "@/widget/Navbar";
import { Sidebar } from "@/widget/Sidebar";

const App = () => {
  const { theme } = useTheme();

  return (
    <div className={`app ${theme}`}>
      <Navbar />
      <div className="content">
        <Sidebar />
        <AppRouter />
      </div>
    </div>
  );
};

export default App;

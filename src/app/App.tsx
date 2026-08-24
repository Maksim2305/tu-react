import "./styles/index.scss";
import { useTheme } from "./provider/themeProvider";
import { AppRouter } from "./provider/router";
import { Navbar } from "@/widget/Navbar";
import { Sidebar } from "@/widget/Sidebar";
import { Suspense } from "react";

const App = () => {
  const { theme } = useTheme();


  return (
    <div className={`app ${theme}`}>
      <Suspense fallback="">
        <Navbar />
        <div className="content">
          <Sidebar />
          <AppRouter />
        </div>
      </Suspense>
    </div>
  );
};

export default App;

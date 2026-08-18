import { Link } from "react-router-dom";
import "./styles/index.scss";
import { useTheme } from "./provider/themeProvider";
import { AppRouter } from "./provider/router";

const App = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`app ${theme}`}>
      <button onClick={toggleTheme}>Toggle</button>
      <Link to="/">Main</Link>
      <Link to="/about">About</Link>
      <AppRouter />
    </div>
  );
};

export default App;

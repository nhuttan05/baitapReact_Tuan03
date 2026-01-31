import React, { useContext } from "react";
import { ThemeProvider, ThemeContext } from "./ThemeContext";
import "./ThemeApp.css";

const Layout = ({ children }) => {
  const { theme } = useContext(ThemeContext);
  return (
    <div className={`layout ${theme}`}>
      <nav>
        <h3>Theme Switcher App</h3>
      </nav>
      {children}
    </div>
  );
};

const Card = () => {
  return (
    <div className="card">
      <h2>Giao diện hiện tại</h2>
      <p>
        Đây là minh chứng cho việc sử dụng useContext để truyền dữ liệu xuyên
        qua nhiều cấp component.
      </p>
      <ThemeButton />
    </div>
  );
};

const ThemeButton = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <button className="theme-btn" onClick={toggleTheme}>
      Chuyển sang chế độ {theme === "light" ? "Tối (Dark)" : "Sáng (Light)"}
    </button>
  );
};

const ThemeApp = () => {
  return (
    <ThemeProvider>
      <Layout>
        <Card />
      </Layout>
    </ThemeProvider>
  );
};

export default ThemeApp;

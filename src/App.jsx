import React, { useState } from "react";
import "./App.css";
import UserForm from "./component/BaiTap01/UserForm";
import DigitalClock from "./component/BaiTap02/DigitalClock";
import ProductList from "./component/BaiTap03/ProductList";
import TodoApp from "./component/BaiTap04/TodoApp";
import Stopwatch from "./component/BaiTap05/Stopwatch";
import FetchUser from "./component/BaiTap06/FetchUser";
import ThemeApp from "./component/BaiTap07/ThemeApp";

function App() {
  const [currentTab, setCurrentTab] = useState(1);

  const renderExercise = () => {
    switch (currentTab) {
      case 1:
        return <UserForm />;
      case 2:
        return <DigitalClock />;
      case 3:
        return <ProductList />;
      case 4:
        return <TodoApp />;
      case 5:
        return <Stopwatch />;
      case 6:
        return <FetchUser />;
      case 7:
        return <ThemeApp />;
      default:
        return <UserForm />;
    }
  };

  return (
    <div>
      {
        <nav>
          {[1, 2, 3, 4, 5, 6, 7].map((num) => (
            <button key={num} onClick={() => setCurrentTab(num)}>
              {" "}
              Bài {num}
            </button>
          ))}
        </nav>
      }
      <div>{renderExercise()}</div>
    </div>
  );
}

export default App;

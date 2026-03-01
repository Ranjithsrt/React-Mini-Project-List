import "./App.css";
import Callback from "./Callback";
import { useState } from "react";

const App = () => {
  const [color, setColor] = useState("#000000");

  const getColor = (e) => {
    setColor(e);
  };
  return (
    <div className="app">
      <h1>🎨 Color Picker</h1>
      <div className="box" style={{ backgroundColor: `${color}` }}>
        <div className="box-overlay">
          {color ? color.toUpperCase() : "#FFFFFF"}
        </div>
      </div>
      <Callback getColor={getColor} />
    </div>
  );
};

export default App;

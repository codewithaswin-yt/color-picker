import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [color, setColor] = useState("#ffffff");

  const generateColor = () => {
    const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
    setColor(randomColor);
  };

  return (
    <div className="container" style={{ backgroundColor: color }}>
      <div className="content-box">
        <h1 className="title">Color Flipper</h1>
        <p className="color-code">Current Color: <span>{color}</span></p>
        <button className="btn" onClick={generateColor}>
          Flip Color
        </button>
      </div>
    </div>
  );
}

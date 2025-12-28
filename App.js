import React, { useEffect, useState } from "react";

export default function App() {
  const [star] = useState(["★", "★", "★", "★", "★"]);
  const [hover, setHover] = useState();
  const [selectStar, setSelectStar] = useState();

  const handleChange = (i) => {
    setHover(i);
  };

  const handleSelectStar = (i) => {
    setSelectStar(i);
  };
  return (
    <>
      {star.map((item, index) => (
        <span
          onMouseEnter={() => {
            handleChange(index);
          }}
          onMouseLeave={() => {
            handleChange(-1);
          }}
          onClick={() => {
            handleSelectStar(index);
          }}
          style={{
            fontSize: "40px",
            cursor: "pointer",
            color: index <= hover || index <= selectStar ? "gold" : "",
          }}
        >
          {item}
        </span>
      ))}
    </>
  );
}

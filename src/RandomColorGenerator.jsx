import { useEffect, useState } from "react";

const RandomColorGenerator = () => {
  const [typeofColor, setTypeOfColor] = useState("HEX");
  const [color, setColor] = useState("#000");

  const randomColorUtility = (length) => {
    return Math.floor(Math.random() * length);
  };

  const handleRandomHexColor = () => {
    const hex = [1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];
    let hexColor = "#";

    for (let i = 0; i < 6; i++) {
      hexColor += hex[randomColorUtility(hex.length)];
    }

    setColor(hexColor);
    console.log(hexColor);
  };

  const handleRandomRgbColor = () => {
    const r = randomColorUtility(256);
    const g = randomColorUtility(256);
    const b = randomColorUtility(256);

    setColor(`rgb(${r}, ${g}, ${b})`);
    console.log(`rgb(${r}, ${g}, ${b})`);
  };

  useEffect(() => {
    if (typeofColor === "HEX") {
      handleRandomHexColor();
    } else {
      handleRandomRgbColor();
    }
  }, [typeofColor]);

  return (
    <div className="random-color-generator">
      <button onClick={() => setTypeOfColor("HEX")}>Create HEX</button>
      <button onClick={() => setTypeOfColor("RGB")}>Create RGB</button>
      <button
        onClick={
          typeofColor === "HEX" ? handleRandomHexColor : handleRandomRgbColor
        }
      >
        Generate Random Color
      </button>
      <div className="color-display" style={{ backgroundColor: color }}>
        <h3>{typeofColor} Color</h3>
        {color}
      </div>
    </div>
  );
};

export default RandomColorGenerator;
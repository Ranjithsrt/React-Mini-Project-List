import { useState, useEffect } from "react";

const Callback = ({ getColor }) => {
  const [activecolor, setActivecolor] = useState("#7b7fed72");
  const [iscopied, setIscopied] = useState(false);

  useEffect(() => {
    if (getColor) getColor(activecolor);
  }, [activecolor, getColor]);

  const copyclipboard = async () => {
    try {
      await navigator.clipboard.writeText(activecolor);
      setIscopied(true);
      setTimeout(() => setIscopied(false), 1200);
    } catch (error) {
      console.error(error);
    }
  };

  const handleColorChange = (e) => {
    setActivecolor(e.target.value);
  };

  return (
    <div className="controls">
      <label className="label">Pick a color</label>
      <div className="color-box">
        <input
          type="color"
          value={activecolor}
          onChange={handleColorChange}
          aria-label="Choose color"
        />
        <div className="hex">{activecolor.toUpperCase()}</div>
        <div
          className="preview"
          style={{ backgroundColor: activecolor }}
          aria-hidden="true"
        />
        <button
          className="copy-btn"
          onClick={copyclipboard}
          aria-label="Copy color"
        >
          Copy
        </button>
      </div>

      {iscopied && <div className="copied">Copied!</div>}
    </div>
  );
};

export default Callback;

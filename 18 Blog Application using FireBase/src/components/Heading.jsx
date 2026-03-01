import React from "react";

const Heading = ({ headingText, text, center = true }) => {
  return (
    <div className={`mb-8 ${center ? "text-center" : "text-left"}`}>
      <h1 className="text-5xl font-bold mb-3">{headingText}</h1>
      {text && <p className="text-sm text-slate-500">{text}</p>}
    </div>
  );
};

export default Heading;

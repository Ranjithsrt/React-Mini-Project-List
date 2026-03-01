import React from "react";
import { Link } from "react-router-dom";


const Change = ({ text, linkText, linktext, link }) => {
  const label = linkText ?? linktext;

  return (
    <div className="my-3 text-center text-sm text-slate-600">
      <span>{text} </span>
      <Link to={link} className="font-medium text-indigo-600 hover:text-indigo-700">
        {label}
      </Link>
    </div>
  );
};

export default Change;

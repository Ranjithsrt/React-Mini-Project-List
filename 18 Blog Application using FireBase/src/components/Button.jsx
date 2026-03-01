import React from "react";

const Button = ({
  text,
  children,
  onClick,
  className = "",
  type = "primary",
  buttonType = "button",
  disabled = false,
}) => {
  const baseStyle =
    "w-full py-2 px-4 border rounded-md shadow-sm text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2";

  const variants = {
    primary:
      "bg-indigo-600 hover:bg-indigo-700 focus:ring-sky-500 text-white border-transparent",
    basic:
      "bg-indigo-600 hover:bg-sky-700 focus:ring-sky-500 text-white border-transparent",
    bascic:
      "bg-indigo-600 hover:bg-sky-700 focus:ring-sky-500 text-white border-transparent",
    secondary:
      "bg-white text-sky-600 border-sky-600 hover:bg-sky-50 focus:ring-sky-500",
    danger:
      "bg-red-600 hover:bg-red-700 focus:ring-red-500 text-white border-transparent",
    success:
      "bg-green-600 hover:bg-green-700 focus:ring-green-500 text-white border-transparent",
    warning:
      "bg-yellow-600 hover:bg-yellow-700 focus:ring-yellow-500 text-white border-transparent",
    ghost:
      "bg-transparent text-sky-600 border-sky-600 hover:bg-sky-50 focus:ring-sky-500",
  };

  const variantClass = variants[type] || variants.primary;
  const disabledClass = disabled ? "opacity-50 cursor-not-allowed" : "";

  return (
    <button
      type={buttonType}
      className={`${baseStyle} ${variantClass} ${disabledClass} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children || text}
    </button>
  );
};

export default Button;

import React from "react";

const Input = ({
  type,
  placeholder,
  value,
  setValue,
  onChange,
  id,
  name,
  className = " ",
}) => {
  const handleChange = onChange ?? ((e) => setValue?.(e.target.value));

  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={handleChange}
      id={id}
      name={name}
      className={`w-full rounded-md border border-slate-300 px-3 py-2 shadow-sm text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${className}`}
    />
  );
};

export default Input;

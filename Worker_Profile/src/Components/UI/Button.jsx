import React from "react";

export default function Button({
  text,
  onClick,
  type = "primary",
  className = "",
}) {
  const base =
    "px-4 py-2 rounded-lg font-semibold transition-colors duration-200 text-sm sm:text-base";
  const variants = {
    primary:
      "bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-300",
    secondary:
      "bg-gray-100 text-gray-700 hover:bg-gray-200 active:bg-gray-300 border border-gray-300",
    outline:
      "border border-gray-400 text-gray-700 hover:bg-gray-100 active:bg-gray-200",
  };

  return (
    <button
      onClick={onClick}
      className={`${base} ${variants[type]} ${className}`}
    >
      {text}
    </button>
  );
}

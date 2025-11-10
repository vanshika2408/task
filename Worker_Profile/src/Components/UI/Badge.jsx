import React from "react";

export default function Badge({ text }) {
  return (
    <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full border border-blue-300">
      {text}
    </span>
  );
}

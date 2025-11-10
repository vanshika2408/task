import React from "react";

export default function Checkbox({ label, checked, onChange }) {
  return (
    <label className="flex items-center space-x-2 text-sm text-gray-600 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
      />
      <span>{label}</span>
    </label>
  );
}

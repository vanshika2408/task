import React from "react";

export default function Slider({ min, max, step, value, onChange }) {
  const handleChange = (e) => {
    const val = Number(e.target.value);
    onChange([val, value[1]]);
  };

  const handleChangeMax = (e) => {
    const val = Number(e.target.value);
    onChange([value[0], val]);
  };

  return (
    <div className="space-y-1">
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value[0]}
        onChange={handleChange}
        className="w-full accent-blue-500"
      />
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value[1]}
        onChange={handleChangeMax}
        className="w-full accent-blue-500"
      />
    </div>
  );
}

import React from "react";

export default function SkillsList({ skills = [] }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-4">
      <h2 className="text-lg font-semibold text-gray-800 mb-3">Skills</h2>

      {skills.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {skills.map((skill, index) => (
            <span
              key={index}
              className="px-3 py-1 text-sm bg-green-100 text-green-700 font-medium rounded-full border border-green-200"
            >
              {skill}
            </span>
          ))}
        </div>
      ) : (
        <p className="text-sm text-gray-500">No skills listed.</p>
      )}
    </div>
  );
}

import React from "react";

export default function DocumentsGallery({ documents = {} }) {
  const { itiCertificate, portfolioPhotos = [] } = documents;

  return (
    <div className="bg-white rounded-2xl shadow-sm p-4">
      <h2 className="text-lg font-semibold text-gray-800 mb-3">
        Documents & Portfolio
      </h2>

      <p className="text-sm text-gray-600 mb-2">
        <strong>ITI Certificate:</strong> {itiCertificate}
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
        {portfolioPhotos.length > 0 ? (
          portfolioPhotos.map((src, index) => (
            <img
              key={index}
              src={src}
              alt={`portfolio-${index}`}
              className="w-full aspect-square object-cover rounded-xl border border-gray-200 hover:scale-[1.02] transition-transform"
            />
          ))
        ) : (
          <p className="text-sm text-gray-500">No portfolio images uploaded.</p>
        )}
      </div>
    </div>
  );
}

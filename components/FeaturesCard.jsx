"use client";

export default function FeaturesCard({ title, features = [], icon }) {
  return (
    <div className="flex flex-col items-start p-4 bg-white rounded-2xl shadow-md  border border-gray-200 w-full">
      {/* Optional icon */}
      {icon && <div className="text-blue-600 text-2xl mb-2">{icon}</div>}

      {/* Title */}
      <h3 className="font-semibold text-lg md:text-xl text-gray-800 mb-2">{title}</h3>

      {/* Render features list */}
      {features.length > 0 && (
        <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm md:text-base">
          {features.map((feature, idx) => (
            <li key={idx}>{feature}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
"use client";

export default function LoadingSpinner({ size = 12, color = "blue-500", text }) {
  // Map color prop to Tailwind class
  const colorClass = {
    "blue-500": "border-t-blue-500 border-b-blue-500",
    "red-500": "border-t-red-500 border-b-red-500",
    "green-500": "border-t-green-500 border-b-green-500",
    "yellow-500": "border-t-yellow-500 border-b-yellow-500",
  }[color] || "border-t-blue-500 border-b-blue-500";

  return (
    <div className="flex flex-col items-center justify-center space-y-2">
      {/* Spinner */}
      <div
        className={`animate-spin rounded-full border-4 border-gray-200 ${colorClass}`}
        style={{ width: `${size}rem`, height: `${size}rem` }}
      />
      {/* Optional text */}
      {text && <span className="text-gray-600 text-sm md:text-base">{text}</span>}
    </div>
  );
}

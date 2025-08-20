"use client";

export default function TraceabilityCard({ traceability }) {
  // destructure input
  const { batch, farm, origin } = traceability || {};

  return (
    <div className="flex flex-col items-start p-4 bg-white rounded-2xl shadow-md border border-gray-200 w-full">
      <h3 className="font-semibold text-lg md:text-xl text-gray-800 mb-2">Traceability</h3>
      <ul className="text-gray-600 text-sm md:text-base space-y-1">
        {batch && <li><span className="font-medium">Batch:</span> {batch}</li>}
        {farm && <li><span className="font-medium">Farm:</span> {farm}</li>}
        {origin && <li><span className="font-medium">Origin:</span> {origin}</li>}
      </ul>
    </div>
  );
}

"use client";

export default function PriceCard({ price, currency = "$", label = "Price" }) {
  return (
    <div className="flex flex-col items-start p-4 bg-white rounded-2xl shadow-md border border-gray-200 w-full">
      <h3 className="font-semibold text-lg md:text-xl text-gray-800 mb-2">{label}</h3>
      <p className="text-2xl font-bold text-green-600">{currency}{price}</p>
    </div>
  );
}


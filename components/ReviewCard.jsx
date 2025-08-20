"use client";

export default function ReviewCard({ review }) {
  const { user, comment, rating } = review;

  // Generate stars
  const maxStars = 5;
  const stars = Array.from({ length: maxStars }, (_, i) =>
    i < rating ? "★" : "☆"
  );

  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-4 w-full flex flex-col space-y-2">
      {/* User + Rating */}
      <div className="flex justify-between items-center mb-2">
        <span className="font-semibold text-gray-800">{user}</span>
        <span className="text-yellow-500 text-lg">{stars.join("")}</span>
      </div>

      {/* Comment */}
      <p className="text-gray-600 text-sm md:text-base">{comment}</p>
    </div>
  );
}

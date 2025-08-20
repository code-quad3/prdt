"use client";

import { useState, useEffect } from 'react';

// This component displays a rating with stars and a progress bar.
// It is designed to be fully responsive and uses Tailwind CSS for styling.
export default function RatingCard({ rating, maxRating = 5, label = "Rating" }) {
  // Use state to manage the progress bar width.
  // We initialize it to 0 and will update it after the component mounts.
  const [progressWidth, setProgressWidth] = useState(0);

  // Use an effect hook to set the final width after the component has rendered.
  // This allows the CSS transition to animate the change from 0 to the final value.
  useEffect(() => {
    const progressPercent = (rating / maxRating) * 100;
    setProgressWidth(progressPercent);
  }, [rating, maxRating]);

  // Array to hold the star JSX elements.
  const stars = [];

  // Loop through the maximum rating to generate the correct number of stars.
  for (let i = 1; i <= maxRating; i++) {
    // Determine which type of star to render based on the rating value.
    if (rating >= i) {
      // Full star: rating is greater than or equal to the current star index.
      stars.push(
        <svg
          key={i}
          className="w-5 h-5 text-yellow-400"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M10 15l-5.878 3.09L5.5 11.545 1 7.455l6.061-.545L10 1l2.939 5.91L19 7.455l-4.5 4.09 1.378 6.545z" />
        </svg>
      );
    } else if (rating >= i - 0.5) {
      // Half star: rating is between (i-1) and (i).
      // We use a linear gradient to fill half of the star.
      stars.push(
        <svg
          key={i}
          className="w-5 h-5 text-yellow-400"
          viewBox="0 0 20 20"
        >
          {/* Use a unique ID for the gradient to prevent conflicts */}
          <defs>
            <linearGradient id={`half-grad-${i}`}>
              {/* Fill the first 50% with the yellow color */}
              <stop offset="50%" stopColor="currentColor" />
              {/* Make the rest of the star transparent */}
              <stop offset="50%" stopColor="transparent" />
            </linearGradient>
          </defs>
          {/* The path is filled with the gradient to create the half-star effect */}
          <path
            fill={`url(#half-grad-${i})`}
            d="M10 15l-5.878 3.09L5.5 11.545 1 7.455l6.061-.545L10 1l2.939 5.91L19 7.455l-4.5 4.09 1.378 6.545z"
          />
        </svg>
      );
    } else {
      // Empty star: rating is less than the current star index.
      // This star is only outlined, not filled.
      stars.push(
        <svg
          key={i}
          className="w-5 h-5 text-gray-300"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          viewBox="0 0 20 20"
        >
          <path d="M10 15l-5.878 3.09L5.5 11.545 1 7.455l6.061-.545L10 1l2.939 5.91L19 7.455l-4.5 4.09 1.378 6.545z" />
        </svg>
      );
    }
  }

  // The main component structure.
  return (
    <div className="flex flex-col items-start p-4 bg-white rounded-2xl shadow-md border border-gray-200 w-full">
      {/* Label for the rating card */}
      <h3 className="font-semibold text-lg md:text-xl text-gray-800 mb-2">{label}</h3>

      {/* Stars and numerical rating display */}
      <div className="flex items-center mb-2 space-x-1">
        {stars}
        <span className="ml-2 text-gray-600 text-sm">{rating.toFixed(1)}/{maxRating}</span>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-yellow-400 h-2 rounded-full"
          style={{ 
            width: `${progressWidth}%`,
            transition: 'width 500ms ease-in-out'
          }}
        ></div>
      </div>
    </div>
  );
}
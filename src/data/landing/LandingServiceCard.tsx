import React from "react";

interface LandingServiceCardProps {
  thumbnail_url: string;
  name: string;
  base_price?: number | string | null;
  actual_price?: number | string | null;
  onClick?: () => void;
}

export default function LandingServiceCard({
  thumbnail_url,
  name,
  base_price,
  actual_price,
  onClick,
}: LandingServiceCardProps) {
  return (
    <div
      className="flex flex-col items-center border md:border-none border-gray-200 shadow-md md:shadow-none rounded-2xl p-2 justify-center cursor-pointer group"
      onClick={onClick}
    >
      <img
        src={thumbnail_url}
        alt={name}
        style={{ width: "120px", height: "120px" }}
        className="object-contain mb-2 group-hover:scale-110 transition-transform"
        onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
          const target = e.target as HTMLImageElement;
          target.onerror = null;
          target.src = "https://via.placeholder.com/120?text=No+Image";
        }}
      />
      <span className="text-base font-semibold text-zinc-700 text-center group-hover:text-indigo-600 transition-colors">
        {name}
      </span>
      {actual_price && (
        <span className="text-xs text-red-500 text-center line-through mt-1 font-semibold">
          Actual Price: ₹{parseFloat(String(actual_price)).toFixed(2)}
        </span>
      )}
      <span className="text-xs text-indigo-600 font-bold text-center mt-0.5">
        Base Price: ₹{base_price ? parseFloat(String(base_price)).toFixed(2) : "-"}
      </span>
    </div>
  );
}
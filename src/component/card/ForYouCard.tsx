import React from "react";

interface ForYouCardProps {
  image: string;
  title: string;
  location: string;
  rating: number;
  reviews: number;
  days: number;
  price: number;
}

const ForYouCard: React.FC<ForYouCardProps> = ({
  image,
  title,
  location,
  rating,
  reviews,
  days,
  price,
}) => {
  return (
    <div className="w-60 border rounded-lg overflow-hidden shadow-sm">
      <img src={image} alt={title} className="w-full h-36 object-cover" />
      <div className="p-3">
        <p className="text-sm text-gray-500">{location}</p>
        <h3 className="font-semibold text-lg">{title}</h3>
        <p className="text-sm text-yellow-500">
          {rating} ({reviews})
        </p>
        <p className="text-sm text-gray-600">{days} days</p>
        <p className="text-sm font-bold">From ${price}</p>
      </div>
    </div>
  );
};

export default ForYouCard;
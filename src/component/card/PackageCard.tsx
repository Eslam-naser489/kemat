import React from "react";

interface PackageCardProps {
  image: string;
  title: string;
  location: string;
  days: number;
  price: number;
}

const PackageCard: React.FC<PackageCardProps> = ({
  image,
  title,
  location,
  days,
  price,
}) => {
  return (
    <div className="w-64 border rounded-lg overflow-hidden shadow-sm">
      <img src={image} alt={title} className="w-full h-40 object-cover" />
      <div className="p-3">
        <h3 className="font-semibold text-lg">{title}</h3>
        <p className="text-sm text-gray-500">{location}</p>
        <p className="text-sm text-gray-600">{days} days</p>
        <p className="text-sm font-bold">From ${price}</p>
      </div>
    </div>
  );
};

export default PackageCard;
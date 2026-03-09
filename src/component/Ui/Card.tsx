import { Link } from "react-router-dom";

interface CardProps {
  id: string;
  image: string;
  title: string;
  price?: string;
  description?: string;
  date?: string;
}

const Card = ({
  id,
  image,
  title,
  price,
  description,
  date,
}: CardProps) => {
  return (
    <Link to={`/restaurant/${id}`}>
      <div className="bg-white rounded-xl shadow hover:shadow-lg transition cursor-pointer">
        <img
          src={image}
          alt={title}
          className="w-full h-60 object-cover rounded-t-xl"
        />

        <div className="p-6">
          {date && (
            <p className="text-sm text-gray-400">{date}</p>
          )}

          <h3 className="text-xl font-semibold text-[#05073C] mt-2">
            {title}
          </h3>

          {description && (
            <p className="text-gray-500 mt-2">
              {description}
            </p>
          )}

          {price && (
            <p className="text-[#EB662B] font-bold mt-4">
              ${price}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
};

export default Card;

import { Link } from "react-router-dom";
import { menuCategoriesData } from "../../data/restaurantsData";
import SectionGrid from "../Ui/SectionGrid";
import Image from "../Ui/Image";

const MenuCategories = () => {
  return (
    <SectionGrid
      title="Browse Our Menu"
      data={menuCategoriesData}
      columns="sm:grid-cols-2 md:grid-cols-4"
      renderItem={(item) => (
        <Link
          to={`/menu?category=${encodeURIComponent(item.title)}`}
          className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition block"
        >
          <Image
            src={item.image}
            alt={item.title}
            width="w-13"
            className="mx-auto mb-4"
          />

          <h3 className="font-semibold text-lg text-[#05073C]">
            {item.title}
          </h3>

          <p className="text-sm text-gray-500 mt-2">
            {item.description}
          </p>

          <span className="text-[#EB662B] mt-4 inline-block">
            Explore Menu
          </span>
        </Link>
      )}
    />
  );
};

export default MenuCategories;

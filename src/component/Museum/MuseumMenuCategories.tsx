import SectionGrid from "../Ui/SectionGrid";
import Image from "../Ui/Image";
import { museumMenuCategoriesData } from "../../data/museumData";

const MuseumMenuCategories = () => {
  return (
    <SectionGrid
      title="Available Services"
      data={museumMenuCategoriesData}
      columns="sm:grid-cols-2 md:grid-cols-4"
      renderItem={(item) => (
        <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition text-center">
          
          <Image
            src={item.image}
            alt={item.title}
            width="w-12"
            className="mx-auto mb-4"
          />

          <h3 className="font-semibold text-lg text-[#05073C]">
            {item.title}
          </h3>

          <p className="text-sm text-gray-500 mt-2">
            {item.description}
          </p>
        </div>
      )}
    />
  );
};

export default MuseumMenuCategories;

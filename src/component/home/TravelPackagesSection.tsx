import React from "react";
import PackageCard from "../card/PackageCard";
import { travelPackagesData } from "../../data/travelPackagesData";
import SectionWrapper from "./SectionWrapper";
import Heading from "../Ui/Heading";

const TravelPackagesSection: React.FC = () => {
  return (
    <SectionWrapper className="relative py-24 overflow-hidden bg-white">
      <Heading title="Travel Packages" />
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-6 ">
        {travelPackagesData.map((item) => (
          <PackageCard
            key={item.id}
            image={item.image}
            title={item.title}
            location={item.location}
            days={item.days}
            price={item.price}
          />
        ))}
      </div>
    </SectionWrapper>
  );
};

export default TravelPackagesSection;

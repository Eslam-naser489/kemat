import React from "react";
import ForYouCard from "../card/ForYouCard";
import { forYouData } from "../../data/forYouData";
import Heading from "../Ui/Heading";
import SectionWrapper from "./SectionWrapper";
const ForYouSection: React.FC = () => {
  return (
     <SectionWrapper  className="relative py-24 overflow-hidden bg-white">
      <Heading title="For You" />
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-6">
        {forYouData.map((item) => (
          <ForYouCard
            key={item.id}
            image={item.image}
            title={item.title}
            location={item.location}
            rating={item.rating}
            reviews={item.reviews}
            days={item.days}
            price={item.price}
          />
        ))}
      </div>
 </SectionWrapper>
  );
};

export default ForYouSection;
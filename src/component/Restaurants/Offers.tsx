import Heading from "../Ui/Heading";
import Card from "../Ui/Card";
import { relatedArticlesData } from "../../data/restaurantData";

const Offers = () => {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <Heading title="Related Articles" />

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {relatedArticlesData.map((item) => (
          <Card
            key={item.id}
            id={item.id}
            image={item.image}
            title={item.title}
            date={item.date}
          />
        ))}
      </div>
    </section>
  );
};

export default Offers;

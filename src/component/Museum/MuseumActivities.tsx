import SectionGrid from "../Ui/SectionGrid";
import Card from "../Ui/Card";
import { museumActivitiesData } from "../../data/museumData";

const MuseumActivities = () => {
  return (
    <SectionGrid
      title="الأنشطة المقترحة"
      data={museumActivitiesData}
      columns="sm:grid-cols-2 md:grid-cols-3"
      renderItem={(item) => (
        <Card
          id={item.id}
          image={item.image}
          title={item.title}
          description={item.description}
        />
      )}
    />
  );
};

export default MuseumActivities;

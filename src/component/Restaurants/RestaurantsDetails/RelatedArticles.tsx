import Card from "../../Ui/Card";

const RelatedArticles = ({ data }: any) => {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-[#05073C]">
        Read More Articles
      </h2>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-4 gap-6">
        {data.map((item: any) => (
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

export default RelatedArticles;

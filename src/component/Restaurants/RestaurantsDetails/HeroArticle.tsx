const HeroArticle = ({ meal }: any) => {
  return (
    <section className="max-w-5xl mx-auto px-6 py-20">
      <h1 className="text-4xl md:text-5xl font-bold text-center text-[#05073C]">
        {meal.title}
      </h1>

      <img
        src={meal.image}
        alt={meal.title}
        className="w-full rounded-xl mt-7"
      />

      <div className="mt-10 text-gray-600 leading-8 whitespace-pre-line">
        {meal.content}
      </div>
    </section>
  );
};

export default HeroArticle;

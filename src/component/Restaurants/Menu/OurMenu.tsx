const tabs = ["All", "Breakfast", "Main Dishes", "Drinks", "Desserts"];

const OurMenu = ({ active, setActive }: any) => {
  return (
    <section className="text-center py-20 px-6">
      <h1 className="text-4xl md:text-6xl font-bold text-[#05073C]">
        Our Menu
      </h1>

      <p className="max-w-xl mx-auto text-gray-500 mt-4">
        We consider all the drivers of change gives you the components you need
        to create a truly happens.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`px-6 py-2 rounded-full border transition ${
              active === tab
                ? "bg-[#EB662B] text-white border-[#EB662B]"
                : "bg-white border-gray-200 hover:bg-gray-100"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </section>
  );
};

export default OurMenu;

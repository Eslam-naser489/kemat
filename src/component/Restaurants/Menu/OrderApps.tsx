const apps = [
  "Uber Eats",
  "GRUBHUB",
  "Postmates",
  "DOORDASH",
  "foodpanda",
  "deliveroo",
  "instacart",
  "JUST EAT",
  "DiDi Food",
];

const OrderApps = () => {
  return (
    <section className="bg-gray-50 py-24 px-6 mt-20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        <div>
          <h2 className="text-3xl font-bold text-[#05073C]">
            You can order through apps
          </h2>

          <p className="text-gray-500 mt-4">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
          {apps.map((app) => (
            <div
              key={app}
              className="bg-white py-4 px-6 rounded-xl shadow-sm text-center"
            >
              {app}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default OrderApps;

import Heading from "../Ui/Heading";

const Delivery = () => {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
      
      <div className="grid grid-cols-2 gap-4">
        <img src="/images/Restaurant/d1.png" className="rounded-xl row-span-2 h-full object-cover" />
        <img src="/images/Restaurant/d2.png" className="rounded-xl object-cover" />
        <img src="/images/Restaurant/d3.png" className="rounded-xl object-cover" />
      </div>

      <div>
        <Heading title="Fastest Food Delivery in City" />

        <p className="text-gray-500 mt-4">
          Our visual designer lets you quickly and easily drag a down your way to custom apps.
        </p>

        <ul className="mt-6 space-y-3 text-gray-600">
          <li>✔ Delivery within 30 minutes</li>
          <li>✔ Best Offer & Prices</li>
          <li>✔ Online Services Available</li>
        </ul>
      </div>
    </section>
  );
};


export default Delivery
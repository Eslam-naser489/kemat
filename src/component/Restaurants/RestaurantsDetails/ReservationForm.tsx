const ReservationForm = () => {
  return (
    <section className="relative mt-20">
      <div className="absolute inset-0 bg-[url('/images/Restaurant/map.png')] bg-cover bg-center opacity-30"></div>

      <div className="relative max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-10">
        <h2 className="text-2xl font-bold text-[#05073C] mb-6">
          Book A Table
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <input type="date" className="border p-3 rounded-lg" />
          <input type="time" className="border p-3 rounded-lg" />
          <input
            type="text"
            placeholder="Your Name"
            className="border p-3 rounded-lg"
          />
          <input
            type="tel"
            placeholder="Phone"
            className="border p-3 rounded-lg"
          />
        </div>

        <button className="mt-6 w-full bg-[#EB662B] text-white py-3 rounded-full hover:opacity-90 transition">
          Book A Table
        </button>
      </div>
    </section>
  );
};

export default ReservationForm;

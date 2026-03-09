const MuseumHighlight = () => {
  return (
    <section className="container mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
      
      <div className="grid grid-cols-2 grid-rows-2 gap-4 h-[500px]">
        
        <img
          src="/images/museum/h1.png"
          className="rounded-xl w-full h-full object-cover row-span-2"
        />

        <img
          src="/images/museum/h2.png"
          className="rounded-xl w-full h-full object-cover"
        />

        <img
          src="/images/museum/h3.png"
          className="rounded-xl w-full h-full object-cover"
        />

      </div>

      <div>
        <h2 className="text-3xl font-bold mb-4 text-[#05073C]">
          Discover History at the Museum
        </h2>

        <p className="text-gray-600 mb-4">
          Explore one of the world's most prestigious museums,
          housing rare artifacts that reflect Islamic civilization
          throughout the ages.
        </p>

        <ul className="list-disc pr-5 text-gray-600 space-y-2">
          <li>Unique archaeological collections</li>
          <li>Specialized guided tours</li>
          <li>Easy booking services</li>
        </ul>
      </div>

    </section>
  );
};

export default MuseumHighlight;

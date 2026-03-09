import { Link } from "react-router-dom";
import Button from "../Ui/Button";

const HeroSection = () => {
  return (
    <section className="h-[90vh] bg-[url('/images/Restaurant/Hero.png')] bg-cover bg-center flex items-center justify-center">
      <div className="text-center max-w-xl px-4">
        <h1 className="text-4xl md:text-6xl font-bold text-[#05073C] mb-6">
          Best food for your taste
        </h1>

        <p className="text-gray-600">
          Discover delectable cuisine and unforgettable moments in our welcoming culinary haven.
        </p>

        <div className="mt-8 flex gap-4 justify-center">
          <Button className="text-white px-6 py-3 rounded-full">
            Book A Table
          </Button>

          <Link
            to="/menu"
            className="border border-[#05073C] px-6 py-3 rounded-full hover:bg-[#05073C] hover:text-white transition"
          >
            Explore Menu
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;


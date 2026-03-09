import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import OurMenu from "../component/Restaurants/Menu/OurMenu";
import OrderApps from "../component/Restaurants/Menu/OrderApps";
import Card from "../component/Ui/Card";
import { menuData } from "../data/menuData";

const Menu = () => {
  const [searchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get("category");

  const [active, setActive] = useState(categoryFromUrl || "All");

  useEffect(() => {
    if (categoryFromUrl) {
      setActive(categoryFromUrl);
    }
  }, [categoryFromUrl]);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [categoryFromUrl]);


  const filtered =
    active === "All"
      ? menuData
      : menuData.filter((item) => item.category === active);

  return (
    <div>
      <OurMenu active={active} setActive={setActive} />

      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filtered.map((item) => (
            <Card
              key={item.id}
              id={item.id}
              image={item.image}
              title={item.title}
              price={item.price}
              description="Made with eggs, lettuce, salt, oil and other ingredients."
            />

          ))}
        </div>
      </section>

      <OrderApps />
    </div>
  );
};

export default Menu;

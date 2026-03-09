import { useEffect } from "react";
import { useParams } from "react-router-dom";

import HeroArticle from "../component/Restaurants/RestaurantsDetails/HeroArticle";
import ReservationForm from "../component/Restaurants/RestaurantsDetails/ReservationForm";
import RelatedArticles from "../component/Restaurants/RestaurantsDetails/RelatedArticles";
import { relatedArticlesData, restaurantsDetailsData } from "../data/restaurantData";


const RestaurantsDetails = () => {
  const { id } = useParams();

  const meal = restaurantsDetailsData.find(
    (item) => item.id === id
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  if (!meal)
    return (
      <div className="text-center py-20 text-xl">
        Article Not Found
      </div>
    );

  return (
    <>
      <HeroArticle meal={meal} />
      <ReservationForm />
      <RelatedArticles data={relatedArticlesData} />
    </>
  );
};

export default RestaurantsDetails;

import React from 'react'

import WhyChooseUsSection from '../component/home/WhyChooseUsSection';
import TrendingDestinationSection from '../component/home/TrendingDestinationSection';
import PopularToursSection from '../component/home/PopularToursSection';
import PromoBanner from '../component/home/PromoBanner';
import CustomerReviewSection from '../component/home/CustomerReviewSection';
import ForYouSection from '../component/home/ForYouSection';
import TravelPackagesSection from '../component/home/TravelPackagesSection';
import PopularThingsToDoSection from '../component/home/PopularThingsToDoSection';
import HeroSection from '../component/home/HeroSection';


const Home: React.FC = () => {

  return (
    <div>
      <HeroSection />
      <WhyChooseUsSection />
      <TrendingDestinationSection />
      <PopularToursSection />
      <PromoBanner /> 
      <PopularThingsToDoSection /> 
      <CustomerReviewSection /> 
      <ForYouSection />
      <TravelPackagesSection />
    </div>
  )
}


export default Home

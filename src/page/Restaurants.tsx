import React from 'react'
import HeroSection from '../component/Restaurants/HeroSection'
import MenuCategories from '../component/Restaurants/MenuCategories'
import Delivery from '../component/Restaurants/Delivery'
import Offers from '../component/Restaurants/Offers'

const Restaurants: React.FC = () => {

  return (
    <div>
        <HeroSection/>
        <MenuCategories/>
        <Delivery/>
        <Offers/>
    </div>
  )
}

export default Restaurants
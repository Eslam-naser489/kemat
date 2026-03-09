import React from 'react'
import RoomsGrid from '../component/Hotels/Rooms/RoomsGrid';
import FacilitiesHero from '../component/Hotels/FacilitiesHero';

const Rooms: React.FC = () => {

  return (
    <div>
      <FacilitiesHero />
      <RoomsGrid />
    </div>
  )
}

export default Rooms
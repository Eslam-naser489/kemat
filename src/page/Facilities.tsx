import React from 'react'
import FacilitiesHero from '../component/Hotels/FacilitiesHero'
import FacilitiesIntro from '../component/Hotels/Facilities/FacilitiesIntro'
import FacilitySection from '../component/Hotels/Facilities/FacilitySection'


const Facilities: React.FC = () => {

  return (
    <div>
            < FacilitiesHero  />
            < FacilitiesIntro />
            < FacilitySection />
    </div>
  )
}

export default Facilities
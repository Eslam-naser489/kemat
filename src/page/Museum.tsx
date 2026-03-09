import React from 'react'
import MuseumHero from '../component/Museum/MuseumHero'
import MuseumHighlight from '../component/Museum/MuseumHighlight'
import MuseumActivities from '../component/Museum/MuseumActivities'
import MuseumBooking from '../component/Museum/MuseumBooking'
import MuseumMenuCategories from '../component/Museum/MuseumMenuCategories'

const Museum: React.FC = () => {

  return (
    <div>
     <MuseumHero /> 
     <MuseumMenuCategories /> 
     <MuseumHighlight /> 
     <MuseumActivities /> 
     <MuseumBooking /> 
    </div>
  )
}

export default Museum
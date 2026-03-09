import React from 'react'
import EventsGrid from '../component/Event/EventsGrid'
import EventIntro from '../component/Event/EventIntro'


const Event: React.FC = () => {

  return (
    <div>
        <EventIntro/>
        <EventsGrid/>
    </div>
  )
}

export default Event
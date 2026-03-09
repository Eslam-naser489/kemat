import React from 'react'
import EventCard from './EventCard'
import { eventsData } from '../../data/eventsData'

const EventsGrid: React.FC = () => {
  return (
    <section className="container mx-auto px-6 py-20">
      <div className="grid md:grid-cols-2 gap-12">
        {eventsData.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </section>
  )
}

export default EventsGrid

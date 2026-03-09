import React from 'react'
import type { EventType } from '../../data/eventsData'

interface Props {
  event: EventType
}

const EventCard: React.FC<Props> = ({ event }) => {
  return (
    <div className="space-y-4">

      <img
        src={event.image}
        alt={event.title}
        className="w-full h-[300px] object-cover"
      />

      <h3 className="text-xl font-semibold text-gray-800">
        {event.title}
      </h3>

      <ul className="text-sm text-gray-500 space-y-1">
        <li>• {event.bedrooms} bedroom</li>
        <li>• {event.beds} beds</li>
        <li>• {event.guests} people</li>
      </ul>

      <div className="flex justify-between items-center pt-4">
        <span className="text-purple-600 font-semibold">
          {event.price.toLocaleString()} per night
        </span>

        <button className="bg-orange-500 text-white px-6 py-2 text-sm hover:bg-orange-600 transition">
          BOOK NOW
        </button>
      </div>

    </div>
  )
}

export default EventCard

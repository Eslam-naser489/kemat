import React from 'react'

const EventIntro: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full h-[75vh]">
        <img
          src="/images/events/hero.png"
          alt="Events Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </section>

      {/* Intro Text Section */}
      <section className="text-center py-20 px-6 bg-gray-100">
        <h2 className="text-3xl font-bold text-[#1f2a44] mb-6">
          ROOMS AND RATES
        </h2>

        <p className="max-w-2xl mx-auto text-gray-600 leading-relaxed">
          Each of our bright, light-flooded rooms come with everything you could possibly
          need for a comfortable stay. And yes, comfort isn’t our only objective, we also
          value good design, sleek contemporary furnishing complemented by the rich tones
          of nature’s palette as visible from our rooms’ sea-view windows and terraces.
        </p>
      </section>
    </>
  )
}

export default EventIntro

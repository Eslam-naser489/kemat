import React from 'react'
import TourHeader from '../component/Tour/TourHeader'
import TourInfo from '../component/Tour/TourInfo'
import BookingCard from '../component/Tour/BookingCard'
import TourSchedule from '../component/Tour/TourSchedule'
import FAQSection from '../component/Tour/FAQSection'
import ReviewsSection from '../component/Tour/ReviewsSection'
import RelatedTours from '../component/Tour/RelatedTours'
import LeaveReply from '../component/Tour/LeaveReply'

function Tour() {
  return (
    <div>
        <TourHeader />
        <TourInfo />
        <BookingCard />
        <TourSchedule />
        <FAQSection />
        <ReviewsSection />
        <RelatedTours />
        <LeaveReply />
    </div>
  )
}

export default Tour
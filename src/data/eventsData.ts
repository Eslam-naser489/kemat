export interface EventType {
  id: number;
  title: string;
  image: string;
  bedrooms: number;
  beds: number;
  guests: number;
  price: number;
}

export const eventsData: EventType[] = [
  {
    id: 1,
    title: "Saleh El Nawawy X Theatro Arkan",
    image: "/images/events/event1.png",
    bedrooms: 1,
    beds: 2,
    guests: 2,
    price: 100000,
  },
  {
    id: 2,
    title: "Comedy Therapy",
    image: "/images/events/event2.png",
    bedrooms: 1,
    beds: 2,
    guests: 2,
    price: 50000,
  },
  {
    id: 3,
    title: "Hakawy International Arts Festival",
    image: "/images/events/event3.png",
    bedrooms: 2,
    beds: 3,
    guests: 4,
    price: 150000,
  },
  {
    id: 4,
    title: "Al Shamashargi Family",
    image: "/images/events/event4.png",
    bedrooms: 1,
    beds: 2,
    guests: 3,
    price: 60000,
  },
];

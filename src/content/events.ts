/**
 * Events — https://madisonpublicmarket.org/events/
 * Related: /movienight/, /madison-public-farmers-market/
 */

export const eventsPageMeta = {
  title: "Events | Madison Public Market",
  description:
    "Upcoming events at Madison Public Market — Wednesday Farmers’ Market, free movie nights, trivia, art markets, and rentable event space in Madison, WI.",
} as const;

export const eventsHero = {
  title: "Events",
  subtitle: "Find New Things To Do At The Market",
  image: {
    src: "/images/events/current/events-hero.webp",
    alt: "Farmers' market crowd in the TruStage MarketReady Hall",
  },
} as const;

export type UpcomingEvent = {
  id: string;
  name: string;
  description: string;
  /** Display date MM/DD/YYYY */
  dateLabel: string;
  /** Optional time shown with the date (e.g. "4:00pm–7:00pm") */
  timeLabel?: string;
  /** Sort key YYYY-MM-DD */
  dateISO: string;
  href: string;
  image: string;
  imageAlt: string;
};

/** Date pill copy: "10/31/2026" or "10/31/2026 · 1:00pm" when time is set */
export function formatEventDateTime(event: UpcomingEvent) {
  return event.timeLabel
    ? `${event.dateLabel} · ${event.timeLabel}`
    : event.dateLabel;
}

/** Ascending by date (closest first). Same-day items keep list order. */
export function sortEventsByDate(items: readonly UpcomingEvent[]) {
  return [...items].sort((a, b) => {
    const byDate = a.dateISO.localeCompare(b.dateISO);
    if (byDate !== 0) return byDate;
    return a.name.localeCompare(b.name);
  });
}

const farmersMarketDescription =
  "Every Wednesday from 4:00pm - 7:00pm the Madison Public Market hosts farmers, artists and entrepreneurs in the TruStage MarketReady Hall! It's the perfect mid-week spot to taste, shop, and connect with the best makers Wisconsin has to offer!";

export const upcomingEvents = {
  items: [
    {
      id: "tarot-2026-12-03",
      name: "Tarot Readings @ Cervato",
      description:
        "Join us for an afternoon of tarot readings with Brandi. Each private tarot reading is just $25 for a 10-12 minute session! First come first served, sign up begins at 3:45pm. Space is limited: you must be there in-person to get your name on the list. 3:45pm-7:00pm",
      dateLabel: "12/03/2026",
      dateISO: "2026-12-03",
      href: "https://www.facebook.com/share/1G4ek1ir1S/",
      image: "/images/events/current/tarot.webp",
      imageAlt: "Tarot readings at Cervato",
    },
    {
      id: "disney-trivia-2026-12-04",
      name: "Disney Trivia at Cervato",
      description:
        "When you wish upon a star... you wish for a night of Disney trivia! Grab your friends and family and join us for a magical hour celebrating all things Disney! From classic animated favorites and unforgettable princesses to Pixar adventures, iconic villains, beloved characters, and songs you just can't help but sing along to, see just how well you know the magic! No tickets or registration required - all ages welcome! 6:00pm-7:00pm",
      dateLabel: "12/04/2026",
      dateISO: "2026-12-04",
      href: "https://www.facebook.com/share/1GdRkM177b/",
      image: "/images/events/current/disney-trivia.jpg",
      imageAlt: "Disney Trivia at Cervato",
    },
    {
      id: "farmers-market-2026-12-09",
      name: "Madison Public Farmer's Market",
      description: farmersMarketDescription,
      dateLabel: "12/09/2026",
      dateISO: "2026-12-09",
      href: "/farmers-market",
      image: "/images/events/current/farmers-market-1209.webp",
      imageAlt: "Vendors at the Madison Public Farmers' Market",
    },
    {
      id: "stitch-fixing-2026-12-09",
      name: "Stitch Fixing with Emma",
      description:
        "Need stitching help with your WIP? Emma from Isthmus Yarns is here to help! Stop by Isthmus Yarns from 6pm-8pm, Wed 12/9 for walk in help!",
      dateLabel: "12/09/2026",
      dateISO: "2026-12-09",
      href: "https://www.facebook.com/share/1EGJ43xzRX/",
      image: "/images/events/current/stitch-fixing.webp",
      imageAlt: "Stitch fixing with Emma from Isthmus Yarns",
    },
    {
      id: "taylor-swift-trivia-2026-12-11",
      name: "Taylor Swift Trivia at Cervato",
      description:
        "Are you ready for it? Grab your fellow Swifties and join us for a night celebrating all things Taylor Swift! From Fearless favorites and Red-era heartbreak to 1989 hits, Reputation anthems, Midnights memories, and everything in between, we'll put your Taylor knowledge to the test! No tickets or registration required - all ages welcome! 6:00pm-7:00pm",
      dateLabel: "12/11/2026",
      dateISO: "2026-12-11",
      href: "https://www.facebook.com/share/1EFA9hGq3z/",
      image: "/images/events/current/taylor-swift-trivia.jpg",
      imageAlt: "Taylor Swift trivia at Cervato",
    },
    {
      id: "holiday-haul-2026-12-13",
      name: "Last-Call Holiday Haul",
      description:
        "Still have a few gifts to find? Looking for something special, unique, and locally made? We’ve got you covered! Join us Sunday, December 13th, from 11 AM–4 PM for the Last-Call Holiday Haul, a festive, one-day shopping experience bringing together local artisans, makers, producers, and independent small businesses.",
      dateLabel: "12/13/2026",
      dateISO: "2026-12-13",
      href: "https://www.facebook.com/share/19pgdQUhRi/",
      image: "/images/events/current/holiday-haul.webp",
      imageAlt: "Last-Call Holiday Haul at Madison Public Market",
    },
    {
      id: "farmers-market-2026-12-16",
      name: "Madison Public Farmers' Market",
      description: farmersMarketDescription,
      dateLabel: "12/16/2026",
      dateISO: "2026-12-16",
      href: "/farmers-market",
      image: "/images/events/current/farmers-market-1216.jpg",
      imageAlt: "Visitors at the Madison Public Farmers' Market",
    },
    {
      id: "chocolate-wine-2026-12-17",
      name: "Gourmet Chocolate & Wine Pairing at Cervato",
      description:
        "Cervato Wine is teaming up with Caed Confections, located right inside the Madison Public Market, to bring you a decadent Wisconsin-made chocolate and wine pairing experience! Discover the art of pairing handcrafted, artisan bonbons from Caed Confections with thoughtfully selected Wisconsin wines from Cervato. Each pairing is designed to complement the flavors, textures, and unique notes of both the chocolate and wine, creating little moments of pure indulgence with every bite and sip. 5:30pm-6:30pm",
      dateLabel: "12/17/2026",
      dateISO: "2026-12-17",
      href: "https://cervato.square.site",
      image: "/images/events/current/chocolate-wine.webp",
      imageAlt: "Gourmet chocolate and wine pairing at Cervato",
    },
    {
      id: "grinch-2026-12-18",
      name: "Dinner and a Movie: The Grinch",
      description:
        "We're turning the Madison Public Market into your new favorite movie destination! Join us for 'Dinner and a Movie at the Market' on Friday, December 18 and settle in for a fun, free movie night at the Market. Grab your friends and family, come hungry, and make an evening of it! Dinner and drinks are available for purchase in the Main Hall. Movie begins at 6:00pm in the Boardman Clark Mezzanine!",
      dateLabel: "12/18/2026",
      dateISO: "2026-12-18",
      href: "/movienight",
      image: "/images/events/current/grinch.webp",
      imageAlt:
        "Dinner and a Movie at the Market: The Grinch, free, Friday Dec 18, movie starts at 6 PM in the Boardman Clark Mezzanine",
    },
    {
      id: "harry-potter-trivia-2026-12-18",
      name: "Harry Potter Trivia at Cervato",
      description:
        "You're a wizard, Harry! Grab your fellow witches and wizards and join us for a magical evening celebrating all things Harry Potter! From Hogwarts houses and unforgettable characters to magical creatures, famous spells, Quidditch, iconic moments, and everything in between, we'll put your wizarding world knowledge to the test! No tickets or registration required - all ages welcome! 6:00pm-7:00pm",
      dateLabel: "12/18/2026",
      dateISO: "2026-12-18",
      href: "https://www.facebook.com/share/1N34Zx89Yr/",
      image: "/images/events/current/harry-potter-trivia.jpg",
      imageAlt: "Harry Potter Trivia at Cervato",
    },
  ] satisfies UpcomingEvent[],
};

export const rentEventSpace = {
  title: "Rent Our Event Space",
  body: "Interested in renting event space at the TruStage MarketReady Hall or the Boardman Clark Mezzanine? Email",
  email: "events@madisonpublicmarket.org",
  image: {
    src: "/images/events/rent-event-space.jpg",
    alt: "Crowd gathered for an Annual Celebration in TruStage MarketReady Hall",
  },
  comingSoonTitle: "Coming soon to this webpage:",
  comingSoon: [
    "Event Calendar",
    "Event space pricing structure and policies",
  ],
} as const;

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
    alt: "Shoppers and vendors at the Madison Public Farmers' Market",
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

export const upcomingEvents = {
  items: [
    {
      id: "grand-opening-2026-11-19",
      name: "Grand Opening Celebration",
      description:
        "We will celebrate our Grand Opening on November 19, 2026 with fanfare, activities, music and our amazing merchants and vendors. 4:00 PM - 8:00 PM",
      dateLabel: "11/19/2026",
      dateISO: "2026-11-19",
      href: "https://www.facebook.com/share/1AFpZvVVa9/",
      image: "/images/events/current/grand-opening.jpg",
      imageAlt: "Grand Opening celebration at Madison Public Market",
    },
    {
      id: "gilmore-girls-trivia-2026-11-20",
      name: "Gilmore Girls Trivia @ Cervato",
      description:
        "Where you lead, we will follow! Grab your friends and join us for a trivia hour celebrating all things Gilmore Girls! From Stars Hollow favorites and unforgettable town events to Luke's Diner, Friday night dinners, iconic quotes, and all the drama of Lorelai and Rory, it's time to see just how well you know your Gilmore Girls trivia! Free to play - no ticket or registration required. 6:00pm-7:00pm",
      dateLabel: "11/20/2026",
      dateISO: "2026-11-20",
      href: "https://www.facebook.com/share/1Hnmqneeab/",
      image: "/images/events/current/gilmore-girls.webp",
      imageAlt: "Gilmore Girls trivia at Cervato",
    },
    {
      id: "farmers-market-2026-11-25",
      name: "Madison Public Farmer' Market",
      description:
        "Every Wednesday from 4:00pm - 7:00pm the Madison Public Market hosts farmers, artists and entrepreneurs in the TruStage MarketReady Hall! It's the perfect mid-week spot to taste, shop, and connect with the best makers Wisconsin has to offer!",
      dateLabel: "11/25/2026",
      dateISO: "2026-11-25",
      href: "/farmers-market",
      image: "/images/events/current/farmers-market.png",
      imageAlt: "Vendors at the Madison Public Farmers' Market",
    },
    {
      id: "closed-thanksgiving-2026-11-26",
      name: "CLOSED for Thanksgiving",
      description:
        "The Madison Public Market will be closed all day on Thanksgiving. We are so grateful for everyone who has come to check out the market and support our Merchants and Vendors!",
      dateLabel: "11/26/2026",
      dateISO: "2026-11-26",
      href: "/events",
      image: "/images/events/current/thanksgiving.jpg",
      imageAlt: "Thanksgiving at Madison Public Market",
    },
    {
      id: "hoppers-2026-11-27",
      name: "Dinner and a Movie: Hoppers",
      description:
        "We're turning the Madison Public Market into your new favorite movie destination! Join us for 'Dinner and a Movie at the Market' on Friday, November 27 and settle in for a fun, free movie night at the Market. Grab your friends and family, come hungry, and make an evening of it! Movie begins at 6:15pm!",
      dateLabel: "11/27/2026",
      dateISO: "2026-11-27",
      href: "/movienight",
      image: "/images/events/dinner-movie-logo.png",
      imageAlt: "Dinner and a Movie at the Market",
    },
    {
      id: "new-girl-trivia-2026-11-27",
      name: "New Girl Trivia @ Cervato",
      description:
        "Who's that girl? It's time to put your New Girl knowledge to the test! Grab your friends and join us for a trivia hour celebrating the hilarious hit TV show New Girl! From Jess, Nick, Schmidt, Winston, and Cece to iconic loft moments, unforgettable quotes, ridiculous shenanigans, and all the laughs in between, see just how well you know the gang! Free to play - no ticket or registration required. 6:00pm-7:00pm",
      dateLabel: "11/27/2026",
      dateISO: "2026-11-27",
      href: "https://www.facebook.com/share/1CGj7pfNK6/",
      image: "/images/events/current/new-girl.webp",
      imageAlt: "New Girl trivia at Cervato",
    },
    {
      id: "small-business-saturday-2026-11-28",
      name: "Small Business Saturday",
      description:
        "Celebrate Small Business Saturday with us at Madison Public Market on Saturday, November 28! Shop local and support 30+ small business owners, all in one convenient stop! Our full-time merchants will be open during their regular business hours, and we'll also host a special Small Business Saturday Pop-Up Market from 11 AM–4 PM, featuring additional local businesses. Whether you're looking for unique gifts, handmade goods, specialty products, or something special for yourself, discover the amazing small businesses that make our community thrive. Skip the big-box stores and make a difference by shopping local!",
      dateLabel: "11/28/2026",
      dateISO: "2026-11-28",
      href: "https://www.facebook.com/share/1CZjVxFtNV/",
      image: "/images/events/current/small-business-saturday-banner.png",
      imageAlt: "Small Business Saturday at Madison Public Market — shop small, support local",
    },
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

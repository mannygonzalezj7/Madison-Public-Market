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
    src: "/images/events/hero.webp",
    alt: "Community gathering inside Madison Public Market",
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
      id: "farmers-market-2026-11-04",
      name: "Madison Public Farmers' Market",
      description:
        "Every Wednesday from 4:00pm - 7:00pm the Madison Public Market hosts farmers, artists and entrepreneurs in the TruStage MarketReady Hall! It's the perfect mid-week spot to taste, shop, and connect with the best makers Wisconsin has to offer!",
      dateLabel: "11/04/2026",
      dateISO: "2026-11-04",
      href: "/farmers-market",
      image: "/images/events/farmers-hall.jpg",
      imageAlt: "Shoppers inside TruStage MarketReady Hall",
    },
    {
      id: "craft-night-2026-11-05",
      name: "Thursday Craft Night (Masks Required)",
      description:
        "Join Isthmus Yarns and friends for the reoccurring Thursday craft night! Bring a craft or buy some yarn from Isthmus Yarns and grab a chair up in the Mezzanine",
      dateLabel: "11/05/2026",
      dateISO: "2026-11-05",
      href: "https://www.facebook.com/events/2492861447786070/2492861457786069/?active_tab=about",
      image: "/images/merchants/isthmus-yarns/isthmus-yarns-small-square-e1785084184133.webp",
      imageAlt: "Isthmus Yarns merchant logo",
    },
    {
      id: "friends-trivia-2026-11-06",
      name: "Friends Trivia at Cervato",
      description:
        "Could you BE any more excited?! Gather your friends and join us for a trivia hour all about the iconic TV show Friends! Test your knowledge of Ross, Rachel, Monica, Chandler, Joey, and Phoebe as we revisit some of the show's most memorable moments. FREE to play! No tickets or registration required! So grab your lobster, brush up on your Central Perk trivia, and join us for a fun hour celebrating one of our favorite TV shows! Could we BE having any more fun?",
      dateLabel: "11/06/2026",
      dateISO: "2026-11-06",
      href: "https://www.facebook.com/share/1FdneWmNTf/",
      image: "/images/events/friends-trivia.jpg",
      imageAlt: "Friends trivia night at Cervato",
    },
    {
      id: "red-cross-2026-11-06",
      name: "Red Cross Blood Drive",
      description:
        "Find your way to a lifesaving impact. Join our Red Cross blood drive November 6th from 1pm to 6pm at the Madison Public Market. Come to give Oct. 19-Nov. 22 for a $10 Amazon Gift Card by email plus 500 bonus points toward exclusive Blood Donor Rewards!",
      dateLabel: "11/06/2026",
      dateISO: "2026-11-06",
      href: "https://www.redcrossblood.org/give.html/drive-results?city=&dt=WB:PL:DR:PM&ed=11%2F06%2F2026&order=DATE&range=10&sd=11%2F06%2F2026&state=&zipSponsor=madisonwi",
      image: "/images/events/red-cross.webp",
      imageAlt: "Red Cross blood drive",
    },
    {
      id: "ala-mode-2026-11-07",
      name: "A La Mode Autumn Market",
      description:
        "Free to attend art market with curated high quality art and gifts from local artists. Check out the 27 vendors at the TruStage MarketReady Hall at Madison Public Market from 12:00pm - 5:00pm",
      dateLabel: "11/07/2026",
      dateISO: "2026-11-07",
      href: "https://www.facebook.com/share/1DQXRNkMfi/",
      image: "/images/events/ala-mode.jpg",
      imageAlt: "A La Mode Autumn Market",
    },
    {
      id: "hotel-transylvania-2026-11-13",
      name: "Dinner and a Movie: Hotel Transylvania",
      description:
        "We're turning the Madison Public Market into your new favorite movie destination! Join us for 'Dinner and a Movie at the Market' on Friday, November 13 and settle in for a fun, free movie night at the Market. Grab your friends and family, come hungry, and make an evening of it! Movie begins at 6:15pm!",
      dateLabel: "11/13/2026",
      dateISO: "2026-11-13",
      href: "/movienight",
      image: "/images/events/dinner-movie-logo.png",
      imageAlt: "Dinner and a Movie at the Market",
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

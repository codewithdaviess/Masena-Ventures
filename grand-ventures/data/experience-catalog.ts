import type { ExperienceCategorySlug } from "@/app/experiences/experience-categories";

export type ExperienceCatalogItem = {
  slug: string;
  title: string;
  category: ExperienceCategorySlug;

  location: string;
  country: "Zimbabwe" | "Zambia" | "Botswana";
  tags: string[];

  pricing: {
    currency: "USD";
    priceFrom: number | null;
    priceType: "per_person";
    additionalFees: {
      name: string;
      amount: number;
      included: boolean;
    }[];
    priceStatus: "indicative" | "needs_confirmation";
    priceNote?: string;
  };

  duration: string;

  summary: string;
  highlights: string[];
  included: string[];
  excluded: string[];
  requirements: string[];

  availability: string;

  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
  };

  featured?: boolean;
  published?: boolean;
  updatedAt?: string;
};

export const experienceCatalog: ExperienceCatalogItem[] = [
  {
    slug: "boma-dinner-drum-show",
    title: "Boma Dinner & Drum Show in Victoria Falls",
    category: "tours",
    location: "Victoria Falls",
    country: "Zimbabwe",
    tags: ["Cultural", "Dining"],
    pricing: {
      currency: "USD",
      priceFrom: 60,
      priceType: "per_person",
      additionalFees: [],
      priceStatus: "indicative",
      priceNote: "Confirm current dinner rate and transfer arrangements.",
    },
    duration: "3 hours",
    summary:
      "Enjoy traditional Zimbabwean cuisine, cultural entertainment and an energetic African drum show at The Boma in Victoria Falls.",
    highlights: [
      "Traditional Zimbabwean dining",
      "Interactive African drumming",
      "Cultural entertainment",
    ],
    included: ["Dinner", "Cultural entertainment", "Drumming experience"],
    excluded: ["Hotel transfers", "Personal drinks", "Personal expenses"],
    requirements: ["Advance reservation recommended"],
    availability: "Evening experience; confirm operating dates.",
    featured: true,
    seo: {
      metaTitle: "Boma Dinner & Drum Show | Victoria Falls",
      metaDescription:
        "Experience traditional Zimbabwean dining, African drumming and cultural entertainment at The Boma in Victoria Falls.",
      keywords: [
        "Boma Dinner Victoria Falls",
        "Victoria Falls Drum Show",
        "Zimbabwe Cultural Dinner",
      ],
    },
  },
  {
    slug: "an-evening-in-a-zimbabwean-home",
    title: "An Evening in a Zimbabwean Home",
    category: "tours",
    published: false,
    location: "Victoria Falls",
    country: "Zimbabwe",
    tags: ["Cultural", "Local"],
    pricing: {
      currency: "USD",
      priceFrom: 40,
      priceType: "per_person",
      additionalFees: [],
      priceStatus: "needs_confirmation",
      priceNote:
        "Obtain a confirmed host and supplier quotation before publishing a price.",
    },
    duration: "2-4 hours",
    summary:
      "Discover everyday Zimbabwean hospitality through a personal cultural visit with a local family.",
    highlights: [
      "Meet a local Zimbabwean family",
      "Experience everyday home life",
      "Discover local food and traditions",
    ],
    included: ["Hosted cultural visit", "Activities confirmed by the host"],
    excluded: ["Transfers unless confirmed", "Personal purchases"],
    requirements: ["Advance arrangement required"],
    availability: "By prior arrangement.",
    seo: {
      metaTitle: "Evening in a Zimbabwean Home | Victoria Falls",
      metaDescription:
        "Discover authentic Zimbabwean hospitality and local traditions during a cultural home visit near Victoria Falls.",
      keywords: [
        "Zimbabwean Home Visit",
        "Zimbabwe Cultural Experience",
        "Victoria Falls Local Culture",
      ],
    },
  },
  {
    slug: "zimbabwean-village-life-cultural-tour",
    title: "Meet the People Village Tour",
    category: "tours",
    published: false,
    location: "Victoria Falls",
    country: "Zimbabwe",
    tags: ["Cultural", "Guided"],
    pricing: {
      currency: "USD",
      priceFrom: 95,
      priceType: "per_person",
      additionalFees: [],
      priceStatus: "indicative",
      priceNote: "Confirm village access, community fees and inclusions.",
    },
    duration: "2-3 hours",
    summary:
      "Explore Zimbabwean village life with a guided introduction to local traditions, community life and cultural heritage.",
    highlights: [
      "Discover local traditions",
      "Learn about rural community life",
      "Interact with local residents",
    ],
    included: ["Guided cultural experience", "Community visit"],
    excluded: ["Hotel transfers unless confirmed", "Personal purchases"],
    requirements: [
      "Respect local customs",
      "Photography subject to permission",
    ],
    availability: "Subject to community and guide availability.",
    seo: {
      metaTitle: "Zimbabwe Village Life Cultural Tour | Victoria Falls",
      metaDescription:
        "Explore Zimbabwean village life, local traditions and community culture on a guided cultural tour near Victoria Falls.",
      keywords: [
        "Zimbabwe Village Tour",
        "Victoria Falls Cultural Tour",
        "Zimbabwe Traditional Village",
      ],
    },
  },
  {
    slug: "zambezi-sunset-dinner-cruise",
    title: "Zambezi Sunset Cruise",
    category: "river",
    location: "Victoria Falls",
    country: "Zimbabwe",
    tags: ["River", "Cruise", "Dining"],
    pricing: {
      currency: "USD",
      priceFrom: 107,
      priceType: "per_person",
      additionalFees: [
        { name: "River / Park Fee", amount: 12, included: false },
      ],
      priceStatus: "indicative",
      priceNote: "Confirm cruise vessel, dinner menu and applicable fees.",
    },
    duration: "2-3 hours",
    summary:
      "Enjoy a memorable evening on the Zambezi River with scenic sunset views, dining and wildlife sightings.",
    highlights: [
      "Sunset views over the Zambezi",
      "Dinner on board",
      "Wildlife sightings along the river",
    ],
    included: [
      "Dinner",
      "Cruise experience",
      "Drinks as specified by operator",
    ],
    excluded: [
      "Applicable river fees if not included",
      "Transfers unless confirmed",
      "Personal expenses",
    ],
    requirements: ["Advance booking recommended"],
    availability:
      "Generally offered in the afternoon and evening; confirm departure times.",
    featured: true,
    seo: {
      metaTitle: "Zambezi Sunset Dinner Cruise | Victoria Falls",
      metaDescription:
        "Enjoy a Zambezi River sunset dinner cruise in Victoria Falls with scenic views, dining and unforgettable river wildlife.",
      keywords: [
        "Zambezi Sunset Dinner Cruise",
        "Victoria Falls Dinner Cruise",
        "Zambezi River Cruise",
      ],
    },
  },
  {
    slug: "zambezi-river-scenic-boat-cruise",
    title: "Zambezi River Scenic Boat Cruise",
    category: "river",
    location: "Victoria Falls",
    country: "Zimbabwe",
    tags: ["River", "Scenic", "Cruise"],
    pricing: {
      currency: "USD",
      priceFrom: 107,
      priceType: "per_person",
      additionalFees: [
        { name: "River / Park Fee", amount: 12, included: false },
      ],
      priceStatus: "indicative",
    },
    duration: "2 hours",
    summary:
      "Cruise along the Zambezi River and enjoy beautiful landscapes, birdlife and opportunities to spot wildlife.",
    highlights: [
      "Scenic Zambezi River views",
      "Birdwatching",
      "Possible wildlife sightings",
    ],
    included: ["Boat cruise", "Refreshments as specified by operator"],
    excluded: ["River fees if not included", "Transfers unless confirmed"],
    requirements: ["Suitable for most travellers"],
    availability: "Daily departures subject to weather and river conditions.",
    featured: true,
    seo: {
      metaTitle: "Zambezi River Boat Cruise | Victoria Falls",
      metaDescription:
        "Discover the Zambezi River on a scenic boat cruise from Victoria Falls with beautiful landscapes and wildlife sightings.",
      keywords: [
        "Zambezi River Cruise",
        "Victoria Falls Boat Cruise",
        "Zambezi Scenic Cruise",
      ],
    },
  },
  {
    slug: "zambezi-river-lunch-cruise",
    title: "Zambezi River Lunch Cruise",
    category: "river",
    location: "Victoria Falls",
    country: "Zimbabwe",
    tags: ["River", "Dining", "Cruise"],
    pricing: {
      currency: "USD",
      priceFrom: 122,
      priceType: "per_person",
      additionalFees: [
        { name: "River / Park Fee", amount: 12, included: false },
      ],
      priceStatus: "indicative",
    },
    duration: "2-3 hours",
    summary:
      "Combine a relaxing daytime Zambezi River cruise with a freshly prepared lunch and scenic river views.",
    highlights: [
      "Lunch on board",
      "Zambezi River scenery",
      "Wildlife and birdwatching",
    ],
    included: ["Cruise", "Lunch", "Operator-specified refreshments"],
    excluded: ["Additional fees if applicable", "Transfers unless confirmed"],
    requirements: ["Advance booking recommended"],
    availability: "Daytime departures subject to availability.",
    seo: {
      metaTitle: "Zambezi River Lunch Cruise | Victoria Falls",
      metaDescription:
        "Enjoy a relaxing Zambezi River lunch cruise in Victoria Falls with scenic views, dining and wildlife opportunities.",
      keywords: [
        "Zambezi Lunch Cruise",
        "Victoria Falls Lunch Cruise",
        "Zambezi River Dining",
      ],
    },
  },
  {
    slug: "zambezi-river-dinner-cruise",
    title: "Zambezi River Dinner Cruise",
    category: "river",
    location: "Victoria Falls",
    country: "Zimbabwe",
    tags: ["River", "Dining", "Cruise"],
    pricing: {
      currency: "USD",
      priceFrom: 127,
      priceType: "per_person",
      additionalFees: [
        { name: "River / Park Fee", amount: 12, included: false },
      ],
      priceStatus: "indicative",
    },
    duration: "2-3 hours",
    summary:
      "Experience an elegant evening dining experience while cruising the Zambezi River near Victoria Falls.",
    highlights: [
      "Evening river cruise",
      "Dinner on board",
      "Sunset and river scenery",
    ],
    included: ["Cruise", "Dinner", "Drinks as specified by operator"],
    excluded: ["Applicable fees if not included", "Transfers unless confirmed"],
    requirements: ["Advance reservation recommended"],
    availability: "Evening departures subject to availability.",
    seo: {
      metaTitle: "Zambezi River Dinner Cruise | Victoria Falls",
      metaDescription:
        "Book a Zambezi River dinner cruise in Victoria Falls for an evening of dining, scenic views and river wildlife.",
      keywords: [
        "Zambezi Dinner Cruise",
        "Victoria Falls Dinner Cruise",
        "Zambezi Evening Cruise",
      ],
    },
  },
  {
    slug: "livingstone-island-breakfast-experience",
    title: "Livingstone Island Breakfast Experience",
    category: "river",
    location: "Livingstone Island",
    country: "Zambia",
    tags: ["Island", "Dining", "Falls"],
    pricing: {
      currency: "USD",
      priceFrom: 174,
      priceType: "per_person",
      additionalFees: [],
      priceStatus: "indicative",
      priceNote:
        "Seasonal reference rate. Confirm the applicable season and inclusions.",
    },
    duration: "2-3 hours",
    summary:
      "Visit Livingstone Island on the Zambian side of Victoria Falls and enjoy breakfast in an extraordinary natural setting.",
    highlights: [
      "Visit Livingstone Island",
      "Views of Victoria Falls",
      "Breakfast overlooking the river",
    ],
    included: ["Island visit", "Breakfast", "Guided experience"],
    excluded: ["Transfers unless specified", "Personal expenses"],
    requirements: [
      "Subject to water levels",
      "Follow guide safety instructions",
    ],
    availability: "Seasonal; dependent on Zambezi River water levels.",
    seo: {
      metaTitle: "Livingstone Island Breakfast | Victoria Falls Zambia",
      metaDescription:
        "Enjoy breakfast on Livingstone Island with remarkable views of Victoria Falls on the Zambian side of the Zambezi River.",
      keywords: [
        "Livingstone Island Breakfast",
        "Victoria Falls Zambia",
        "Livingstone Island Tour",
      ],
    },
  },
  {
    slug: "livingstone-island-lunch-experience",
    title: "Livingstone Island Lunch Experience",
    category: "river",
    location: "Livingstone Island",
    country: "Zambia",
    tags: ["Island", "Dining", "Falls"],
    pricing: {
      currency: "USD",
      priceFrom: 224,
      priceType: "per_person",
      additionalFees: [],
      priceStatus: "indicative",
      priceNote: "Seasonal reference rate. Confirm current operator rates.",
    },
    duration: "2-3 hours",
    summary:
      "Enjoy a special lunch experience on Livingstone Island surrounded by the spectacular scenery of Victoria Falls.",
    highlights: [
      "Exclusive island setting",
      "Lunch overlooking the falls",
      "Guided island visit",
    ],
    included: ["Island visit", "Lunch", "Guided experience"],
    excluded: ["Transfers unless specified", "Personal expenses"],
    requirements: ["Subject to water levels and safety conditions"],
    availability: "Seasonal; confirm operating dates.",
    seo: {
      metaTitle: "Livingstone Island Lunch Experience | Zambia",
      metaDescription:
        "Experience a memorable lunch on Livingstone Island with spectacular views of Victoria Falls in Zambia.",
      keywords: [
        "Livingstone Island Lunch",
        "Livingstone Island Zambia",
        "Victoria Falls Island Experience",
      ],
    },
  },
  {
    slug: "livingstone-island-high-tea-experience",
    title: "Livingstone Island High Tea Experience",
    category: "river",
    location: "Livingstone Island",
    country: "Zambia",
    tags: ["Island", "Dining", "Luxury"],
    pricing: {
      currency: "USD",
      priceFrom: 214,
      priceType: "per_person",
      additionalFees: [],
      priceStatus: "indicative",
      priceNote: "Seasonal reference rate. Verify current operator pricing.",
    },
    duration: "2-3 hours",
    summary:
      "Enjoy an elegant high tea experience on Livingstone Island with remarkable views of Victoria Falls.",
    highlights: [
      "High tea on Livingstone Island",
      "Scenic waterfall views",
      "Guided island experience",
    ],
    included: ["Island visit", "High tea", "Guided experience"],
    excluded: ["Transfers unless specified", "Personal expenses"],
    requirements: ["Subject to water levels"],
    availability: "Seasonal; advance reservation recommended.",
    seo: {
      metaTitle: "Livingstone Island High Tea | Victoria Falls",
      metaDescription:
        "Enjoy a special Livingstone Island high tea experience with extraordinary views of Victoria Falls, Zambia.",
      keywords: [
        "Livingstone Island High Tea",
        "Victoria Falls High Tea",
        "Zambia Island Experience",
      ],
    },
  },
  {
    slug: "zambezi-river-jet-boat-experience",
    title: "Zambezi River Jet Boat Experience",
    category: "river",
    location: "Victoria Falls",
    country: "Zimbabwe",
    tags: ["River", "Adventure"],
    pricing: {
      currency: "USD",
      priceFrom: 153,
      priceType: "per_person",
      additionalFees: [
        { name: "River / Park Fee", amount: 12, included: false },
      ],
      priceStatus: "indicative",
    },
    duration: "2-3 hours",
    summary:
      "Experience the excitement of jet boating through the dramatic rapids and scenery of the Zambezi River.",
    highlights: [
      "High-speed river adventure",
      "Zambezi rapids",
      "Spectacular gorge scenery",
    ],
    included: ["Jet boat activity", "Safety briefing", "Safety equipment"],
    excluded: ["Applicable fees if not included", "Transfers unless confirmed"],
    requirements: [
      "Operator age and health restrictions apply",
      "Follow all safety instructions",
    ],
    availability: "Subject to river levels and operating conditions.",
    seo: {
      metaTitle: "Zambezi River Jet Boat | Victoria Falls",
      metaDescription:
        "Experience an exhilarating Zambezi River jet boat adventure near Victoria Falls and explore the dramatic river gorge.",
      keywords: [
        "Zambezi Jet Boat",
        "Victoria Falls Jet Boating",
        "Zambezi River Adventure",
      ],
    },
  },
  {
    slug: "devils-pool-livingstone-island-experience",
    title: "Devil's Pool & Livingstone Island Experience",
    category: "adrenalin",
    location: "Livingstone Island",
    country: "Zambia",
    tags: ["Island", "Adventure", "Falls"],
    pricing: {
      currency: "USD",
      priceFrom: 169,
      priceType: "per_person",
      additionalFees: [],
      priceStatus: "indicative",
      priceNote:
        "Price depends on departure and meal package. Confirm seasonal availability.",
    },
    duration: "2-3 hours",
    summary:
      "Experience the remarkable natural setting of Devil's Pool and Livingstone Island at the edge of Victoria Falls.",
    highlights: [
      "Visit Livingstone Island",
      "Experience Devil's Pool when permitted",
      "Views of Victoria Falls",
    ],
    included: [
      "Boat transfer to island",
      "Guided experience",
      "Meal according to selected departure",
    ],
    excluded: ["Transfers unless confirmed", "Personal expenses"],
    requirements: [
      "Seasonal activity",
      "Strict swimming and safety restrictions",
      "Minimum age restrictions apply",
    ],
    availability:
      "Only during suitable low-water conditions and when authorised by operators.",
    seo: {
      metaTitle: "Devil's Pool & Livingstone Island | Zambia",
      metaDescription:
        "Discover Devil's Pool and Livingstone Island with a guided experience at the edge of Victoria Falls in Zambia.",
      keywords: [
        "Devils Pool",
        "Livingstone Island",
        "Devils Pool Zambia",
        "Victoria Falls Swimming",
      ],
    },
  },
  {
    slug: "victoria-falls-flight-of-angels",
    title: "Victoria Falls Flight of Angels",
    category: "air",
    location: "Victoria Falls",
    country: "Zimbabwe",
    tags: ["Scenic", "Air", "Helicopter"],
    pricing: {
      currency: "USD",
      priceFrom: 211,
      priceType: "per_person",
      additionalFees: [
        { name: "Helicopter / Park Fee", amount: 25, included: false },
      ],
      priceStatus: "indicative",
      priceNote: "Confirm flight duration, departure side and applicable fees.",
    },
    duration: "13 minutes",
    summary:
      "Take to the skies on a scenic helicopter flight over Victoria Falls and enjoy breathtaking aerial views of the waterfall and Zambezi River.",
    highlights: [
      "Aerial views of Victoria Falls",
      "Zambezi River scenery",
      "Scenic helicopter flight",
    ],
    included: ["Helicopter flight", "Safety briefing"],
    excluded: [
      "Applicable aviation or park fees if not included",
      "Transfers unless confirmed",
    ],
    requirements: [
      "Passenger weight restrictions may apply",
      "Weight declaration required",
    ],
    availability: "Daily weather permitting.",
    featured: true,
    seo: {
      metaTitle: "Flight of Angels | Victoria Falls Helicopter Flight",
      metaDescription:
        "Experience the famous Flight of Angels helicopter tour over Victoria Falls for unforgettable aerial views of the waterfall.",
      keywords: [
        "Flight of Angels",
        "Victoria Falls Helicopter Flight",
        "Victoria Falls Scenic Flight",
      ],
    },
  },
  {
    slug: "victoria-falls-gorge-helicopter-flight",
    title: "Victoria Falls Gorge Helicopter Flight",
    category: "air",
    location: "Victoria Falls",
    country: "Zimbabwe",
    tags: ["Scenic", "Air", "Helicopter"],
    pricing: {
      currency: "USD",
      priceFrom: 378,
      priceType: "per_person",
      additionalFees: [
        { name: "Helicopter / Park Fee", amount: 35, included: false },
      ],
      priceStatus: "indicative",
      priceNote: "Confirm the specific extended route with the operator.",
    },
    duration: "25 minutes",
    summary:
      "Discover Victoria Falls from above on an extended scenic helicopter journey featuring the waterfall and surrounding Zambezi gorge.",
    highlights: [
      "Extended helicopter route",
      "Victoria Falls aerial views",
      "Zambezi gorge scenery",
    ],
    included: ["Helicopter flight", "Safety briefing"],
    excluded: ["Applicable fees if not included", "Transfers unless confirmed"],
    requirements: ["Weight restrictions apply", "Weather dependent"],
    availability: "Daily weather permitting.",
    seo: {
      metaTitle: "Gorge Helicopter Flight | Victoria Falls",
      metaDescription:
        "Explore Victoria Falls and the spectacular Zambezi gorge on an extended scenic helicopter flight.",
      keywords: [
        "Victoria Falls Gorge Helicopter",
        "25 Minute Helicopter Flight",
        "Zambezi Gorge Flight",
      ],
    },
  },
  {
    slug: "victoria-falls-13-minute-helicopter-flight",
    title: "Victoria Falls 13-Minute Helicopter Flight",
    category: "air",
    location: "Victoria Falls",
    country: "Zimbabwe",
    tags: ["Scenic", "Air", "Helicopter"],
    pricing: {
      currency: "USD",
      priceFrom: 211,
      priceType: "per_person",
      additionalFees: [
        { name: "Helicopter / Park Fee", amount: 25, included: false },
      ],
      priceStatus: "indicative",
    },
    duration: "13 minutes",
    summary:
      "Enjoy a classic 13-minute helicopter flight above Victoria Falls with impressive views of the waterfall and surrounding landscape.",
    highlights: [
      "13-minute flight",
      "Aerial waterfall views",
      "Zambezi River scenery",
    ],
    included: ["Helicopter flight", "Safety briefing"],
    excluded: ["Applicable fees if not included", "Transfers unless confirmed"],
    requirements: ["Weight restrictions apply", "Weather dependent"],
    availability: "Daily weather permitting.",
    seo: {
      metaTitle: "13-Minute Helicopter Flight | Victoria Falls",
      metaDescription:
        "Book a 13-minute helicopter flight over Victoria Falls and enjoy spectacular aerial views of the world's famous waterfall.",
      keywords: [
        "13 Minute Helicopter Flight",
        "Victoria Falls Helicopter Tour",
        "Victoria Falls Flight",
      ],
    },
  },
  {
    slug: "victoria-falls-25-minute-helicopter-flight",
    title: "Victoria Falls 25-Minute Helicopter Flight",
    category: "air",
    location: "Victoria Falls",
    country: "Zimbabwe",
    tags: ["Scenic", "Air", "Helicopter"],
    pricing: {
      currency: "USD",
      priceFrom: 378,
      priceType: "per_person",
      additionalFees: [
        { name: "Helicopter / Park Fee", amount: 35, included: false },
      ],
      priceStatus: "indicative",
    },
    duration: "25 minutes",
    summary:
      "Explore Victoria Falls and its surrounding wilderness from the air on an extended 25-minute helicopter flight.",
    highlights: [
      "Extended aerial flight",
      "Victoria Falls views",
      "Zambezi River and gorge scenery",
    ],
    included: ["Helicopter flight", "Safety briefing"],
    excluded: ["Applicable fees if not included", "Transfers unless confirmed"],
    requirements: ["Weight restrictions apply", "Weather dependent"],
    availability: "Daily weather permitting.",
    seo: {
      metaTitle: "25-Minute Helicopter Flight | Victoria Falls",
      metaDescription:
        "Experience an extended 25-minute helicopter flight over Victoria Falls and the magnificent Zambezi landscape.",
      keywords: [
        "25 Minute Helicopter Flight",
        "Victoria Falls Extended Flight",
        "Victoria Falls Aerial Tour",
      ],
    },
  },
  {
    slug: "zambia-15-minute-microlight-flight",
    title: "Zambia 15-Minute Microlight Flight",
    category: "air",
    location: "Livingstone",
    country: "Zambia",
    tags: ["Scenic", "Air", "Microlight"],
    pricing: {
      currency: "USD",
      priceFrom: 198,
      priceType: "per_person",
      additionalFees: [
        { name: "Aviation / Park Fee", amount: 6, included: false },
      ],
      priceStatus: "indicative",
      priceNote:
        "Confirm aircraft, flight route and fees with the Zambian operator.",
    },
    duration: "15 minutes",
    summary:
      "Experience the thrill of flying above the Zambezi landscape on a microlight flight departing from Livingstone.",
    highlights: [
      "Open-air flying experience",
      "Aerial views of the Zambezi",
      "Unique perspective of Victoria Falls",
    ],
    included: ["Microlight flight", "Safety briefing"],
    excluded: ["Applicable fees if not included", "Transfers unless confirmed"],
    requirements: [
      "Operator weight and age restrictions apply",
      "Weather dependent",
    ],
    availability: "Subject to weather and aircraft availability.",
    seo: {
      metaTitle: "15-Minute Microlight Flight | Livingstone Zambia",
      metaDescription:
        "Discover the Zambezi landscape from above on a thrilling 15-minute microlight flight in Livingstone, Zambia.",
      keywords: [
        "Livingstone Microlight Flight",
        "Zambia Microlight",
        "Victoria Falls Microlight",
      ],
    },
  },
  {
    slug: "victoria-falls-white-water-rafting",
    title: "Victoria Falls White Water Rafting",
    category: "adrenalin",
    location: "Victoria Falls",
    country: "Zimbabwe",
    tags: ["Adventure", "River", "Rafting"],
    pricing: {
      currency: "USD",
      priceFrom: 194,
      priceType: "per_person",
      additionalFees: [
        { name: "River / Park Fee", amount: 12, included: false },
      ],
      priceStatus: "indicative",
      priceNote:
        "Seasonal reference rate. Confirm river access and current rafting season.",
    },
    duration: "2-4 hours",
    summary:
      "Take on the powerful rapids of the Zambezi River on a guided white-water rafting adventure below Victoria Falls.",
    highlights: [
      "World-famous Zambezi rapids",
      "Professional rafting guides",
      "Spectacular Batoka Gorge",
    ],
    included: ["Rafting equipment", "Professional guides", "Safety briefing"],
    excluded: ["Applicable fees if not included", "Transfers unless confirmed"],
    requirements: [
      "Swimming ability may be required",
      "Age and fitness restrictions apply",
    ],
    availability: "Seasonal; dependent on water levels and river conditions.",
    featured: true,
    seo: {
      metaTitle: "White Water Rafting | Victoria Falls Zimbabwe",
      metaDescription:
        "Experience exciting white-water rafting on the Zambezi River below Victoria Falls in the spectacular Batoka Gorge.",
      keywords: [
        "Victoria Falls White Water Rafting",
        "Zambezi Rafting",
        "Batoka Gorge Rafting",
      ],
    },
  },
  {
    slug: "victoria-falls-gorge-swing",
    title: "Victoria Falls Gorge Swing",
    category: "adrenalin",
    location: "Victoria Falls",
    country: "Zimbabwe",
    tags: ["Adventure", "Adrenaline"],
    pricing: {
      currency: "USD",
      priceFrom: 147,
      priceType: "per_person",
      additionalFees: [{ name: "Activity Fee", amount: 6, included: false }],
      priceStatus: "indicative",
    },
    duration: "1-2 hours",
    summary:
      "Take an exhilarating leap into the Batoka Gorge on a thrilling gorge swing adventure near Victoria Falls.",
    highlights: [
      "Gorge swing experience",
      "Dramatic gorge scenery",
      "Professional activity crew",
    ],
    included: ["Safety equipment", "Activity briefing", "Gorge swing"],
    excluded: [
      "Applicable activity fees if not included",
      "Transfers unless confirmed",
    ],
    requirements: [
      "Weight restrictions apply",
      "Minimum age restrictions apply",
    ],
    availability: "Subject to weather and operator availability.",
    seo: {
      metaTitle: "Gorge Swing | Victoria Falls Adventure",
      metaDescription:
        "Experience the thrill of a gorge swing over the dramatic Batoka Gorge near Victoria Falls, Zimbabwe.",
      keywords: [
        "Victoria Falls Gorge Swing",
        "Batoka Gorge Swing",
        "Zimbabwe Adventure Activities",
      ],
    },
  },
  {
    slug: "tandem-gorge-swing-experience",
    title: "Tandem Gorge Swing Experience",
    category: "adrenalin",
    location: "Victoria Falls",
    country: "Zimbabwe",
    tags: ["Adventure", "Adrenaline", "Tandem"],
    pricing: {
      currency: "USD",
      priceFrom: 218,
      priceType: "per_person",
      additionalFees: [{ name: "Activity Fee", amount: 6, included: false }],
      priceStatus: "indicative",
      priceNote:
        "Confirm whether the quoted rate is per person or per tandem booking.",
    },
    duration: "1-2 hours",
    summary:
      "Share an adrenaline-filled tandem gorge swing experience above the dramatic Batoka Gorge.",
    highlights: [
      "Tandem gorge swing",
      "Shared adventure",
      "Batoka Gorge views",
    ],
    included: ["Safety equipment", "Activity briefing", "Tandem swing"],
    excluded: ["Transfers unless confirmed", "Additional fees if applicable"],
    requirements: [
      "Combined and individual weight limits apply",
      "Operator approval required",
    ],
    availability: "Subject to weather and operator availability.",
    seo: {
      metaTitle: "Tandem Gorge Swing | Victoria Falls",
      metaDescription:
        "Share an unforgettable tandem gorge swing adventure over the spectacular Batoka Gorge near Victoria Falls.",
      keywords: [
        "Tandem Gorge Swing",
        "Victoria Falls Tandem Adventure",
        "Batoka Gorge Activities",
      ],
    },
  },
  {
    slug: "victoria-falls-tandem-zipline",
    title: "Victoria Falls Tandem Zipline",
    category: "adrenalin",
    location: "Victoria Falls",
    country: "Zimbabwe",
    tags: ["Adventure", "Adrenaline", "Tandem"],
    pricing: {
      currency: "USD",
      priceFrom: 176,
      priceType: "per_person",
      additionalFees: [{ name: "Activity Fee", amount: 6, included: false }],
      priceStatus: "indicative",
    },
    duration: "1 hour",
    summary:
      "Fly side by side with a companion on an exciting tandem zipline above the Batoka Gorge.",
    highlights: [
      "Side-by-side zipline",
      "Spectacular gorge scenery",
      "Guided adventure",
    ],
    included: ["Zipline activity", "Safety equipment", "Safety briefing"],
    excluded: ["Applicable fees if not included", "Transfers unless confirmed"],
    requirements: [
      "Weight restrictions apply",
      "Minimum age restrictions apply",
    ],
    availability: "Subject to weather and operator availability.",
    seo: {
      metaTitle: "Tandem Zipline | Victoria Falls",
      metaDescription:
        "Enjoy a tandem zipline adventure over the Batoka Gorge with spectacular scenery near Victoria Falls.",
      keywords: [
        "Victoria Falls Tandem Zipline",
        "Batoka Gorge Zipline",
        "Tandem Zipline Zimbabwe",
      ],
    },
  },
  {
    slug: "victoria-falls-flying-fox-experience",
    title: "Victoria Falls Flying Fox Experience",
    category: "adrenalin",
    location: "Victoria Falls",
    country: "Zimbabwe",
    tags: ["Adventure", "Adrenaline"],
    pricing: {
      currency: "USD",
      priceFrom: 78,
      priceType: "per_person",
      additionalFees: [{ name: "Activity Fee", amount: 6, included: false }],
      priceStatus: "indicative",
    },
    duration: "1 hour",
    summary:
      "Enjoy a thrilling horizontal flight across the Batoka Gorge on the Flying Fox adventure near Victoria Falls.",
    highlights: [
      "Horizontal gorge flight",
      "Panoramic gorge views",
      "Adrenaline-filled experience",
    ],
    included: ["Flying Fox activity", "Safety equipment", "Safety briefing"],
    excluded: ["Applicable fees if not included", "Transfers unless confirmed"],
    requirements: ["Weight and age restrictions apply"],
    availability: "Subject to weather and operator availability.",
    seo: {
      metaTitle: "Flying Fox | Victoria Falls Adventure",
      metaDescription:
        "Experience the Victoria Falls Flying Fox and soar horizontally across the spectacular Batoka Gorge.",
      keywords: [
        "Victoria Falls Flying Fox",
        "Batoka Gorge Flying Fox",
        "Flying Fox Zimbabwe",
      ],
    },
  },
  {
    slug: "victoria-falls-canopy-tour",
    title: "Victoria Falls Canopy Tour",
    category: "adrenalin",
    location: "Victoria Falls",
    country: "Zimbabwe",
    tags: ["Adventure", "Guided", "Canopy"],
    pricing: {
      currency: "USD",
      priceFrom: 91,
      priceType: "per_person",
      additionalFees: [{ name: "Activity Fee", amount: 6, included: false }],
      priceStatus: "indicative",
    },
    duration: "2 hours",
    summary:
      "Explore the forest canopy and Batoka Gorge through a series of elevated walkways, bridges and zipline sections.",
    highlights: [
      "Multiple canopy platforms",
      "Suspension bridges",
      "Gorge scenery",
    ],
    included: ["Guided canopy tour", "Safety equipment", "Activity briefing"],
    excluded: ["Applicable fees if not included", "Transfers unless confirmed"],
    requirements: [
      "Follow guide instructions",
      "Age and weight restrictions may apply",
    ],
    availability: "Subject to weather and operator availability.",
    seo: {
      metaTitle: "Victoria Falls Canopy Tour | Batoka Gorge",
      metaDescription:
        "Discover the Batoka Gorge from above on a guided Victoria Falls canopy tour with bridges and thrilling zipline sections.",
      keywords: [
        "Victoria Falls Canopy Tour",
        "Batoka Gorge Canopy Tour",
        "Zimbabwe Canopy Adventure",
      ],
    },
  },
  {
    slug: "victoria-falls-zipline-experience",
    title: "Victoria Falls Zipline Experience",
    category: "adrenalin",
    location: "Victoria Falls",
    country: "Zimbabwe",
    tags: ["Adventure", "Adrenaline", "Zipline"],
    pricing: {
      currency: "USD",
      priceFrom: 119,
      priceType: "per_person",
      additionalFees: [{ name: "Activity Fee", amount: 6, included: false }],
      priceStatus: "indicative",
    },
    duration: "1 hour",
    summary:
      "Experience the excitement of a zipline ride above the Batoka Gorge near Victoria Falls.",
    highlights: [
      "Zipline adventure",
      "Batoka Gorge views",
      "Professional activity crew",
    ],
    included: ["Zipline activity", "Safety equipment", "Safety briefing"],
    excluded: ["Applicable fees if not included", "Transfers unless confirmed"],
    requirements: ["Weight and age restrictions apply"],
    availability: "Subject to weather and operator availability.",
    seo: {
      metaTitle: "Zipline Experience | Victoria Falls Zimbabwe",
      metaDescription:
        "Book a Victoria Falls zipline experience and enjoy an exciting ride over the spectacular Batoka Gorge.",
      keywords: [
        "Victoria Falls Zipline",
        "Batoka Gorge Zipline",
        "Zimbabwe Zipline Adventure",
      ],
    },
  },
  {
    slug: "victoria-falls-bungee-jump",
    title: "Victoria Falls Bungee Jump",
    category: "adrenalin",
    location: "Victoria Falls Bridge",
    country: "Zimbabwe",
    tags: ["Adventure", "Adrenaline", "Bungee"],
    pricing: {
      currency: "USD",
      priceFrom: 166,
      priceType: "per_person",
      additionalFees: [],
      priceStatus: "indicative",
      priceNote:
        "Confirm current operator rate, bridge access and applicable fees.",
    },
    duration: "1-2 hours",
    summary:
      "Take the ultimate leap from Victoria Falls Bridge on one of the region's most iconic adrenaline adventures.",
    highlights: [
      "Bungee jump from Victoria Falls Bridge",
      "Spectacular gorge views",
      "Professional jump crew",
    ],
    included: ["Bungee jump", "Safety equipment", "Safety briefing"],
    excluded: ["Transfers unless confirmed", "Personal expenses"],
    requirements: [
      "Strict weight restrictions apply",
      "Health screening and operator approval required",
    ],
    availability:
      "Subject to bridge access, weather and operator availability.",
    seo: {
      metaTitle: "Victoria Falls Bungee Jump | Zimbabwe",
      metaDescription:
        "Experience the iconic Victoria Falls Bridge bungee jump with breathtaking views of the Batoka Gorge.",
      keywords: [
        "Victoria Falls Bungee Jump",
        "Victoria Falls Bridge Bungee",
        "Zimbabwe Adrenaline Activities",
      ],
    },
  },
  {
    slug: "victoria-falls-quad-bike-adventure",
    title: "Victoria Falls Quad Bike Adventure",
    category: "adrenalin",
    location: "Victoria Falls",
    country: "Zimbabwe",
    tags: ["Adventure", "Quad Biking", "Off Road"],
    pricing: {
      currency: "USD",
      priceFrom: 75,
      priceType: "per_person",
      additionalFees: [],
      priceStatus: "indicative",
      priceNote: "Confirm route, ride duration and transfer inclusions.",
    },
    duration: "1-2 hours",
    summary:
      "Explore the landscapes around Victoria Falls on an exciting guided quad biking adventure.",
    highlights: [
      "Guided quad biking",
      "Off-road scenery",
      "Adventure outside town",
    ],
    included: ["Quad bike", "Safety equipment", "Guide and briefing"],
    excluded: ["Transfers unless confirmed", "Personal expenses"],
    requirements: [
      "Driving licence may be required",
      "Minimum age and weight restrictions apply",
    ],
    availability: "Subject to weather and operator availability.",
    seo: {
      metaTitle: "Quad Bike Adventure | Victoria Falls Zimbabwe",
      metaDescription:
        "Explore the countryside around Victoria Falls on a guided quad bike adventure through scenic off-road trails.",
      keywords: [
        "Victoria Falls Quad Biking",
        "Zimbabwe Quad Bike",
        "Victoria Falls Adventure",
      ],
    },
  },
  {
    slug: "victoria-falls-wildlife-safari-experience",
    title: "Victoria Falls Wildlife Safari Experience",
    category: "safari",
    location: "Victoria Falls",
    country: "Zimbabwe",
    tags: ["Wildlife", "Safari"],
    pricing: {
      currency: "USD",
      priceFrom: 102,
      priceType: "per_person",
      additionalFees: [
        { name: "National Park Fee", amount: 18, included: false },
      ],
      priceStatus: "indicative",
      priceNote: "Confirm safari location and vehicle inclusions.",
    },
    duration: "2-3 hours",
    summary:
      "Discover the wildlife around Victoria Falls on a guided safari through the surrounding wilderness.",
    highlights: [
      "Wildlife viewing",
      "Experienced safari guide",
      "African landscapes",
    ],
    included: ["Safari vehicle", "Professional guide"],
    excluded: ["Park fees if not included", "Transfers unless confirmed"],
    requirements: ["Wildlife sightings are not guaranteed"],
    availability: "Morning and afternoon departures subject to availability.",
    seo: {
      metaTitle: "Wildlife Safari | Victoria Falls Zimbabwe",
      metaDescription:
        "Discover African wildlife on a guided safari experience around Victoria Falls, Zimbabwe.",
      keywords: [
        "Victoria Falls Wildlife Safari",
        "Zimbabwe Safari",
        "Victoria Falls Game Viewing",
      ],
    },
  },
  {
    slug: "victoria-falls-big-cat-conservation-experience",
    title: "Victoria Falls Big Cat Conservation Experience",
    category: "safari",
    location: "Victoria Falls",
    country: "Zimbabwe",
    tags: ["Wildlife", "Conservation", "Big Cats"],
    pricing: {
      currency: "USD",
      priceFrom: 150,
      priceType: "per_person",
      additionalFees: [],
      priceStatus: "indicative",
      priceNote: "Confirm the specific conservation operator and programme.",
    },
    duration: "2-3 hours",
    summary:
      "Discover big cat conservation initiatives near Victoria Falls through an educational wildlife experience.",
    highlights: [
      "Learn about big cat conservation",
      "Wildlife education",
      "Guided experience",
    ],
    included: ["Guided programme", "Conservation interpretation"],
    excluded: ["Transfers unless confirmed", "Personal expenses"],
    requirements: ["Follow animal welfare and safety instructions"],
    availability: "Subject to programme and operator availability.",
    seo: {
      metaTitle: "Big Cat Conservation Experience | Victoria Falls",
      metaDescription:
        "Learn about big cat conservation through an educational wildlife experience near Victoria Falls, Zimbabwe.",
      keywords: [
        "Victoria Falls Big Cat Conservation",
        "Zimbabwe Wildlife Conservation",
        "Big Cat Experience",
      ],
    },
  },
  {
    slug: "victoria-falls-elephant-interaction-experience",
    title: "Victoria Falls Elephant Interaction Experience",
    category: "safari",
    location: "Victoria Falls",
    country: "Zimbabwe",
    tags: ["Wildlife", "Conservation", "Elephants"],
    pricing: {
      currency: "USD",
      priceFrom: 170,
      priceType: "per_person",
      additionalFees: [
        { name: "National Park Fee", amount: 10, included: false },
      ],
      priceStatus: "indicative",
      priceNote:
        "Confirm the exact operator, animal welfare policy and interaction format.",
    },
    duration: "1-2 hours",
    summary:
      "Discover elephants through an educational wildlife experience focused on understanding these remarkable animals.",
    highlights: [
      "Learn about elephant behaviour",
      "Guided wildlife interpretation",
      "Educational experience",
    ],
    included: ["Guided programme", "Educational interpretation"],
    excluded: ["Transfers unless confirmed", "Personal expenses"],
    requirements: ["Follow operator animal welfare and safety rules"],
    availability: "Subject to operator and animal welfare protocols.",
    seo: {
      metaTitle: "Elephant Experience | Victoria Falls Zimbabwe",
      metaDescription:
        "Discover elephant behaviour and conservation through an educational elephant experience near Victoria Falls.",
      keywords: [
        "Victoria Falls Elephant Experience",
        "Zimbabwe Elephant Conservation",
        "Elephant Interaction",
      ],
    },
  },
  {
    slug: "victoria-falls-elephant-riding-experience",
    title: "Victoria Falls Elephant Riding Experience",
    category: "safari",
    location: "Victoria Falls",
    country: "Zimbabwe",
    tags: ["Wildlife", "Elephant"],
    pricing: {
      currency: "USD",
      priceFrom: 175,
      priceType: "per_person",
      additionalFees: [
        { name: "National Park Fee", amount: 10, included: false },
      ],
      priceStatus: "needs_confirmation",
      priceNote:
        "Do not publish until a specific operator, activity and ethical/welfare credentials have been verified.",
    },
    duration: "To be confirmed",
    summary:
      "Enquire about elephant-related wildlife experiences in the Victoria Falls region and their operator practices.",
    highlights: ["Wildlife education", "Learn about elephant behaviour"],
    included: ["To be confirmed with operator"],
    excluded: ["To be confirmed"],
    requirements: ["Verify animal welfare standards before offering"],
    availability: "To be confirmed.",
    seo: {
      metaTitle: "Elephant Experiences | Victoria Falls",
      metaDescription:
        "Explore elephant experiences around Victoria Falls and learn about elephant behaviour and wildlife conservation.",
      keywords: [
        "Victoria Falls Elephant Activities",
        "Zimbabwe Elephant Experience",
        "Elephant Wildlife Experience",
      ],
    },
  },
  {
    slug: "full-day-chobe-safari",
    title: "Full Day Chobe Safari",
    category: "safari",
    location: "Chobe National Park",
    country: "Zambia",
    tags: ["Wildlife", "Safari", "Chobe"],
    pricing: {
      currency: "USD",
      priceFrom: 185,
      priceType: "per_person",
      additionalFees: [
        { name: "National Park Fee", amount: 25, included: false },
      ],
      priceStatus: "indicative",
    },
    duration: "Full day",
    summary:
      "Enjoy a full-day safari experience exploring Chobe National Park and its abundant wildlife.",
    highlights: ["Chobe National Park", "Wildlife viewing", "Full-day safari"],
    included: ["Safari experience", "Guide"],
    excluded: ["National park fees", "Transfers unless confirmed"],
    requirements: ["Advance booking recommended"],
    availability: "Subject to border and park arrangements.",
    seo: {
      metaTitle: "Full Day Chobe Safari",
      metaDescription:
        "Explore Chobe National Park on a full-day safari experience.",
      keywords: ["Chobe Safari", "Full Day Chobe Safari", "Botswana Safari"],
    },
  },
  {
    slug: "full-day-hwange-safari",
    title: "Full Day Hwange Safari",
    category: "safari",
    location: "Hwange National Park",
    country: "Zimbabwe",
    tags: ["Wildlife", "Safari", "Hwange"],
    pricing: {
      currency: "USD",
      priceFrom: 345,
      priceType: "per_person",
      additionalFees: [
        { name: "National Park Fee", amount: 20, included: false },
      ],
      priceStatus: "indicative",
    },
    duration: "Full day",
    summary: "Discover Hwange National Park on a full-day guided safari.",
    highlights: ["Hwange National Park", "Wildlife viewing", "Full-day safari"],
    included: ["Safari experience", "Guide"],
    excluded: ["National park fees", "Transfers unless confirmed"],
    requirements: ["Advance booking recommended"],
    availability: "Subject to park and guide availability.",
    seo: {
      metaTitle: "Full Day Hwange Safari",
      metaDescription:
        "Explore Hwange National Park on a full-day safari experience.",
      keywords: ["Hwange Safari", "Full Day Hwange Safari", "Zimbabwe Safari"],
    },
  },
  {
    slug: "victoria-falls-lion-walking-experience",
    title: "Victoria Falls Lion Walking Experience",
    category: "safari",
    location: "Victoria Falls",
    country: "Zimbabwe",
    tags: ["Wildlife", "Conservation", "Big Cats"],
    pricing: {
      currency: "USD",
      priceFrom: 170,
      priceType: "per_person",
      additionalFees: [
        { name: "National Park Fee", amount: 17, included: false },
      ],
      priceStatus: "indicative",
      priceNote:
        "Confirm operator, conservation programme and animal welfare standards.",
    },
    duration: "2-3 hours",
    summary:
      "Explore a guided lion-related wildlife programme near Victoria Falls, with a focus on conservation and education.",
    highlights: [
      "Learn about lion conservation",
      "Wildlife interpretation",
      "Guided programme",
    ],
    included: ["Guided programme", "Educational briefing"],
    excluded: ["Transfers unless confirmed", "Personal expenses"],
    requirements: [
      "Operator age and safety restrictions apply",
      "Verify programme ethics",
    ],
    availability: "Subject to operator availability and programme conditions.",
    seo: {
      metaTitle: "Lion Experience | Victoria Falls Zimbabwe",
      metaDescription:
        "Discover lion conservation programmes and wildlife education experiences around Victoria Falls, Zimbabwe.",
      keywords: [
        "Victoria Falls Lion Experience",
        "Zimbabwe Lion Conservation",
        "Lion Walking Experience",
      ],
    },
  },
  {
    slug: "victoria-falls-cheetah-walking-experience",
    title: "Victoria Falls Cheetah Walking Experience",
    category: "safari",
    location: "Victoria Falls",
    country: "Zimbabwe",
    tags: ["Wildlife", "Conservation", "Cheetah"],
    pricing: {
      currency: "USD",
      priceFrom: 170,
      priceType: "per_person",
      additionalFees: [],
      priceStatus: "indicative",
      priceNote: "Confirm operator and the exact programme before publishing.",
    },
    duration: "2-3 hours",
    summary:
      "Learn about cheetahs and wildlife conservation through a guided educational programme near Victoria Falls.",
    highlights: [
      "Cheetah education",
      "Conservation interpretation",
      "Guided wildlife programme",
    ],
    included: ["Guided programme", "Educational briefing"],
    excluded: ["Transfers unless confirmed", "Personal expenses"],
    requirements: [
      "Verify animal welfare practices",
      "Operator restrictions apply",
    ],
    availability: "Subject to operator availability.",
    seo: {
      metaTitle: "Cheetah Experience | Victoria Falls Zimbabwe",
      metaDescription:
        "Learn about cheetahs and wildlife conservation through a guided experience near Victoria Falls, Zimbabwe.",
      keywords: [
        "Victoria Falls Cheetah Experience",
        "Zimbabwe Cheetah Conservation",
        "Cheetah Walking",
      ],
    },
  },
  {
    slug: "zambezi-national-park-game-drive",
    title: "Safari Game Drive",
    category: "safari",
    location: "Zambezi National Park",
    country: "Zimbabwe",
    tags: ["Wildlife", "Safari", "Game Drive"],
    pricing: {
      currency: "USD",
      priceFrom: 102,
      priceType: "per_person",
      additionalFees: [
        { name: "National Park Fee", amount: 17, included: false },
      ],
      priceStatus: "indicative",
    },
    duration: "2-3 hours",
    summary:
      "Explore Zambezi National Park on a guided game drive in search of elephants, buffalo, giraffes and other African wildlife.",
    highlights: [
      "Guided game drive",
      "Zambezi wilderness",
      "Wildlife viewing opportunities",
    ],
    included: ["Safari vehicle", "Professional guide"],
    excluded: ["Park fees if not included", "Transfers unless confirmed"],
    requirements: ["Wildlife sightings are not guaranteed"],
    availability: "Morning and afternoon departures subject to availability.",
    seo: {
      metaTitle: "Zambezi National Park Game Drive | Zimbabwe",
      metaDescription:
        "Discover wildlife in Zambezi National Park on a guided game drive near Victoria Falls, Zimbabwe.",
      keywords: [
        "Zambezi National Park Game Drive",
        "Victoria Falls Safari",
        "Zimbabwe Game Drive",
      ],
    },
  },
  {
    slug: "private-game-reserve-safari-experience",
    title: "Private Game Reserve Safari Experience",
    category: "safari",
    location: "Victoria Falls Region",
    country: "Zimbabwe",
    tags: ["Wildlife", "Safari", "Private Reserve"],
    pricing: {
      currency: "USD",
      priceFrom: 150,
      priceType: "per_person",
      additionalFees: [
        { name: "National Park Fee", amount: 17, included: false },
      ],
      priceStatus: "indicative",
      priceNote:
        "Reserve, transfer, duration and inclusions must be confirmed.",
    },
    duration: "3-4 hours",
    summary:
      "Enjoy a guided safari experience in a private game reserve near the Victoria Falls region.",
    highlights: [
      "Private reserve setting",
      "Guided wildlife viewing",
      "African wilderness",
    ],
    included: ["Game drive", "Professional guide"],
    excluded: [
      "Transfers unless confirmed",
      "Applicable reserve fees if not included",
    ],
    requirements: ["Reserve access subject to availability"],
    availability: "Subject to reserve operating schedules.",
    seo: {
      metaTitle: "Private Game Reserve Safari | Victoria Falls",
      metaDescription:
        "Discover African wildlife on a guided private game reserve safari near Victoria Falls, Zimbabwe.",
      keywords: [
        "Private Game Reserve Safari",
        "Victoria Falls Private Safari",
        "Zimbabwe Wildlife",
      ],
    },
  },
  {
    slug: "zambezi-night-drive-bush-dinner",
    title: "Zambezi Night Drive & Bush Dinner",
    category: "safari",
    location: "Victoria Falls",
    country: "Zimbabwe",
    tags: ["Wildlife", "Dining", "Night Safari"],
    pricing: {
      currency: "USD",
      priceFrom: 195,
      priceType: "per_person",
      additionalFees: [
        { name: "National Park Fee", amount: 10, included: false },
      ],
      priceStatus: "indicative",
      priceNote:
        "Confirm the night-drive route, dinner arrangements and applicable park fees.",
    },
    duration: "3-4 hours",
    summary:
      "Experience the African bush after dark with a guided night drive followed by a memorable outdoor dinner.",
    highlights: [
      "Night-time wildlife viewing",
      "Guided safari drive",
      "Bush dining experience",
    ],
    included: ["Night drive", "Dinner", "Guide"],
    excluded: ["Park fees if not included", "Transfers unless confirmed"],
    requirements: [
      "Wildlife sightings are not guaranteed",
      "Advance reservation recommended",
    ],
    availability: "Evening departures subject to weather and park regulations.",
    seo: {
      metaTitle: "Zambezi Night Drive & Bush Dinner | Victoria Falls",
      metaDescription:
        "Experience a guided Zambezi night safari and enjoy an unforgettable bush dinner near Victoria Falls.",
      keywords: [
        "Zambezi Night Drive",
        "Victoria Falls Bush Dinner",
        "Zimbabwe Night Safari",
      ],
    },
  },
  {
    slug: "zambia-rhino-safari-experience",
    title: "Zambia Rhino Safari Experience",
    category: "safari",
    location: "Mosi-oa-Tunya National Park",
    country: "Zambia",
    tags: ["Wildlife", "Safari", "Rhino"],
    pricing: {
      currency: "USD",
      priceFrom: 165,
      priceType: "per_person",
      additionalFees: [],
      priceStatus: "needs_confirmation",
      priceNote:
        "Confirm current Zambia Wildlife Authority fees, reserve access and operator quotation.",
    },
    duration: "2-3 hours",
    summary:
      "Discover Zambia's wildlife on a guided safari in Mosi-oa-Tunya National Park, known for its white rhino tracking opportunities.",
    highlights: [
      "Rhino tracking opportunities",
      "Mosi-oa-Tunya National Park",
      "Guided wildlife experience",
    ],
    included: ["Professional guide", "Safari vehicle"],
    excluded: [
      "Park and conservation fees unless confirmed",
      "Transfers unless confirmed",
    ],
    requirements: [
      "Wildlife sightings are not guaranteed",
      "Follow guide instructions",
    ],
    availability: "Subject to park regulations and operator availability.",
    seo: {
      metaTitle: "Rhino Safari | Mosi-oa-Tunya National Park Zambia",
      metaDescription:
        "Discover Zambia's white rhinos on a guided wildlife safari in Mosi-oa-Tunya National Park near Livingstone.",
      keywords: [
        "Zambia Rhino Safari",
        "Mosi oa Tunya Rhino Tracking",
        "Livingstone Wildlife Safari",
      ],
    },
  },
  {
    slug: "victoria-falls-guided-walking-tour",
    title: "Tour of the Victoria Falls",
    category: "tours",
    location: "Victoria Falls Rainforest",
    country: "Zimbabwe",
    tags: ["Guided", "Walking", "Nature"],
    pricing: {
      currency: "USD",
      priceFrom: 25,
      priceType: "per_person",
      additionalFees: [
        {
          name: "Victoria Falls Rainforest Park Entry",
          amount: 58,
          included: false,
        },
      ],
      priceStatus: "indicative",
      priceNote:
        "Verify the applicable visitor nationality category and park entry fee before quoting.",
    },
    duration: "2-3 hours",
    summary:
      "Explore the Zimbabwean side of Victoria Falls with a knowledgeable guide and discover the waterfall's viewpoints, history and natural beauty.",
    highlights: [
      "Guided rainforest walk",
      "Multiple waterfall viewpoints",
      "History and geology of Victoria Falls",
    ],
    included: ["Professional guide", "Guided walking tour"],
    excluded: [
      "National park entrance fee",
      "Transfers unless confirmed",
      "Personal expenses",
    ],
    requirements: [
      "Comfortable walking shoes recommended",
      "Rain protection recommended",
    ],
    availability: "Generally available daily, subject to park operating hours.",
    featured: true,
    seo: {
      metaTitle: "Victoria Falls Guided Walking Tour | Zimbabwe",
      metaDescription:
        "Explore the Zimbabwean rainforest on a guided Victoria Falls walking tour with spectacular waterfall viewpoints.",
      keywords: [
        "Victoria Falls Guided Tour",
        "Victoria Falls Walking Tour",
        "Victoria Falls Rainforest Tour",
      ],
    },
  },
  {
    slug: "zambia-25-minute-microlight-flight",
    title: "Zambia 25-Minute Microlight Flight",
    category: "air",
    location: "Livingstone",
    country: "Zambia",
    tags: ["Scenic", "Air", "Microlight"],
    pricing: {
      currency: "USD",
      priceFrom: 390,
      priceType: "per_person",
      additionalFees: [],
      priceStatus: "indicative",
    },
    duration: "25 minutes",
    summary: "Take in an extended aerial view of Victoria Falls and the Zambezi landscape from a microlight.",
    highlights: ["Open-air flying experience", "Victoria Falls views", "Zambezi scenery"],
    included: ["Microlight flight", "Safety briefing"],
    excluded: ["Applicable fees if not included", "Transfers unless confirmed"],
    requirements: ["Operator weight and age restrictions apply", "Weather dependent"],
    availability: "Subject to weather and aircraft availability.",
    seo: {
      metaTitle: "25-Minute Microlight Flight | Livingstone Zambia",
      metaDescription: "See Victoria Falls and the Zambezi from above on a 25-minute microlight flight.",
      keywords: ["25 Minute Microlight Flight", "Livingstone Microlight", "Victoria Falls Scenic Flight"],
    },
  },
  {
    slug: "simunye-theatre-experience",
    title: "Simunye Theatre",
    category: "tours",
    location: "Victoria Falls",
    country: "Zimbabwe",
    tags: ["Culture", "Entertainment", "Theatre"],
    pricing: {
      currency: "USD",
      priceFrom: 60,
      priceType: "per_person",
      additionalFees: [],
      priceStatus: "indicative",
    },
    duration: "2 hours",
    summary: "Enjoy a lively evening of Zimbabwean music, dance and theatre in Victoria Falls.",
    highlights: ["Live performance", "Zimbabwean culture", "Evening entertainment"],
    included: ["Theatre admission"],
    excluded: ["Transfers unless confirmed", "Personal expenses"],
    requirements: ["Arrive before the performance begins"],
    availability: "Subject to performance schedule.",
    seo: {
      metaTitle: "Simunye Theatre | Victoria Falls",
      metaDescription: "Experience Zimbabwean culture through live music, dance and theatre in Victoria Falls.",
      keywords: ["Simunye Theatre", "Victoria Falls Theatre", "Zimbabwe Culture"],
    },
  },
  {
    slug: "bamba-tram-sunrise-run",
    title: "Bamba Tram Sunrise Run",
    category: "tours",
    location: "Victoria Falls",
    country: "Zimbabwe",
    tags: ["Sunrise", "Scenic", "Tour"],
    pricing: {
      currency: "USD",
      priceFrom: 75,
      priceType: "per_person",
      additionalFees: [],
      priceStatus: "indicative",
    },
    duration: "2 hours",
    summary: "Start the day with a scenic sunrise tram experience around Victoria Falls.",
    highlights: ["Sunrise views", "Scenic tram ride", "Victoria Falls area"],
    included: ["Tram experience", "Guide"],
    excluded: ["Transfers unless confirmed", "Personal expenses"],
    requirements: ["Early morning departure"],
    availability: "Subject to operator availability and weather.",
    seo: {
      metaTitle: "Bamba Tram Sunrise Run | Victoria Falls",
      metaDescription: "See Victoria Falls at sunrise on a scenic Bamba Tram experience.",
      keywords: ["Bamba Tram", "Victoria Falls Sunrise", "Victoria Falls Tram Tour"],
    },
  },
];

// Travel and booking guides. Facts are kept conservative and approximate on purpose;
// distances and rules should be re-checked when a guide is updated.
// Inline links use the form [label](/path/).

export type GuideSection = { heading: string; paragraphs: string[]; list?: string[] };

export type Guide = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  published: string;
  updated: string;
  image: string;
  imageAlt: string;
  intro: string[];
  sections: GuideSection[];
  faqs: { question: string; answer: string }[];
  cta: string;
};

export const guides: Guide[] = [
  {
    slug: "how-to-rent-a-car-in-guwahati",
    title: "How to Rent a Car in Guwahati: Documents & Booking Tips",
    description:
      "A step-by-step guide to renting a self-drive car or a car with driver in Guwahati: documents needed, deposit, fuel, tolls and how to book on WhatsApp.",
    h1: "How to Rent a Car in Guwahati",
    published: "2026-12-01",
    updated: "2026-12-01",
    image: "/gallery/12.jpg",
    imageAlt: "Customer with a rented Hyundai hatchback on a Guwahati road",
    intro: [
      "Renting a car in Guwahati is the easiest way to explore the city and the Northeast at your own pace. This guide explains what you need, how booking works and what to check before you drive away.",
      "Short answer: keep your driving licence and a government ID ready, choose a car, and send your dates and pick-up point on WhatsApp. The car can be delivered to your home, hotel, Guwahati Airport or Guwahati Railway Station.",
    ],
    sections: [
      {
        heading: "Documents you need to rent a car",
        paragraphs: ["For a self-drive car you will need:"],
        list: [
          "A valid driving licence for the vehicle type",
          "A government-issued photo ID such as Aadhaar, passport or PAN card",
          "For international visitors, an International Driving Permit (IDP) along with your home licence",
        ],
      },
      {
        heading: "Self-drive or with a driver?",
        paragraphs: [
          "Choose self-drive if you are confident on Indian roads and want privacy and flexibility. Choose a car with driver for airport transfers, weddings, business travel or hill roads you have not driven before. We compare both in detail in [Self-Drive vs Car with Driver](/guides/self-drive-vs-car-with-driver-guwahati/).",
        ],
      },
      {
        heading: "How to book with Axom Car Rental",
        paragraphs: ["Booking takes a few minutes on WhatsApp or a phone call:"],
        list: [
          "Pick a car or bike from [our fleet](/#fleet). Daily prices are shown on each card.",
          "Send your pick-up date, return date and pick-up location on WhatsApp to +91 93654 87276.",
          "Tell us if you need a driver or plan to go outstation, so we can suggest the right vehicle.",
          "We confirm availability and the total, then deliver the vehicle at the agreed time.",
        ],
      },
      {
        heading: "Deposit, fuel, tolls and late returns",
        paragraphs: [
          "A refundable security deposit is taken for self-drive rentals; the amount depends on the vehicle. Fuel is either included in the package or you return the car with the same fuel level. Tolls, parking and interstate taxes are paid separately during the trip. If you expect to return late, inform us in advance, as extra hourly or daily charges may apply.",
        ],
      },
      {
        heading: "Tips before you drive away",
        paragraphs: [],
        list: [
          "Walk around the car and photograph any existing scratches.",
          "Check fuel level, tyres and that the AC works.",
          "Save our number for 24/7 support on call and WhatsApp.",
          "For Meghalaya or Arunachal trips, tell us your route in advance. Arunachal Pradesh requires an Inner Line Permit for most Indian visitors.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I rent a car in Guwahati without a driver?",
        answer: "Yes. Self-drive cars are available from ₹1,700 per day with a valid driving licence and a government ID.",
      },
      {
        question: "Can the rental car be delivered to Guwahati Airport?",
        answer: "Yes. Share your flight details when booking and the car can be delivered at Guwahati Airport (LGBI).",
      },
    ],
    cta: "Ready to book? Send your dates on WhatsApp and we will confirm availability.",
  },
  {
    slug: "self-drive-vs-car-with-driver-guwahati",
    title: "Self-Drive vs Car with Driver in Guwahati: Which to Choose?",
    description:
      "Self-drive or chauffeur-driven? Compare cost, comfort, hill driving and flexibility to pick the right rental car for your Guwahati and Northeast trip.",
    h1: "Self-Drive vs Car with Driver in Guwahati",
    published: "2026-12-01",
    updated: "2026-12-01",
    image: "/gallery/17.jpg",
    imageAlt: "Traveller with a rented car on a misty hill road near Guwahati",
    intro: [
      "Both options get you around Guwahati and the Northeast. The right choice depends on who is driving, where you are going and how much you want to relax.",
      "Short answer: pick self-drive for flexibility and privacy on familiar roads; pick a car with driver for airport transfers, group trips, events and long hill drives such as Shillong or Tawang.",
    ],
    sections: [
      {
        heading: "Quick comparison",
        paragraphs: [],
        list: [
          "Flexibility: self-drive lets you change plans any time; with a driver you agree the route in advance.",
          "Effort: with a driver you can rest, work or enjoy the view; self-drive means you drive the whole way.",
          "Hill roads: Meghalaya and Arunachal roads have sharp bends and fog. An experienced local driver helps if you are new to them.",
          "Parking and navigation: a local driver knows the city, parking spots and traffic patterns in Guwahati.",
          "Cost: self-drive cars start at ₹1,700 per day with Axom. Car with driver is quoted per trip based on the route and days.",
        ],
      },
      {
        heading: "When self-drive is the better choice",
        paragraphs: [
          "Self-drive suits couples, friends and families who are comfortable driving in India and want to stop wherever they like. It is ideal for city errands, day trips to places like Pobitora or Chandubi Lake, and road trips where you want full control. See [self drive car rental in Guwahati](/self-drive-car-rental-guwahati/) for available cars.",
        ],
      },
      {
        heading: "When to book a car with driver",
        paragraphs: [
          "Book a [car with driver](/car-rental-with-driver-guwahati/) for airport pick-ups, weddings and family functions, business meetings, and long outstation trips. Larger groups usually choose a 7-seater like the Ertiga, Kia Carens or Innova Crysta for comfort.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is it safe to self-drive from Guwahati to Shillong?",
        answer: "Yes for confident drivers. The road is about 100 km and mostly a good highway, but drive carefully on bends and in fog, and avoid rushing after dark.",
      },
      {
        question: "Can I book a driver for just one day?",
        answer: "Yes. Share your date, pick-up point and plan on WhatsApp and we will quote for the day.",
      },
    ],
    cta: "Not sure which suits your trip? Message us your plan and we will suggest the best option.",
  },
  {
    slug: "guwahati-to-kaziranga-road-trip",
    title: "Guwahati to Kaziranga by Car: Road Trip Guide",
    description:
      "Planning a Guwahati to Kaziranga road trip? Distance, driving time, route, safari season and tips for renting a car in Guwahati for Kaziranga National Park.",
    h1: "Guwahati to Kaziranga by Car",
    published: "2026-12-01",
    updated: "2026-12-01",
    image: "/gallery/13.jpg",
    imageAlt: "Mahindra Thar parked by a riverside on an Assam road trip",
    intro: [
      "Kaziranga National Park, home to most of the world's one-horned rhinos, is one of the most popular road trips from Guwahati.",
      "Short answer: Kaziranga's central range at Kohora is roughly 200 km from Guwahati, about 4 to 5 hours by car along NH27 and NH715 via Nagaon.",
    ],
    sections: [
      {
        heading: "Distance and driving time",
        paragraphs: [
          "The Assam Environment and Forest Department lists Kohora (central range) at about 210 km from Guwahati Railway Station, roughly 4 hours by road. Allow 4 to 5 hours depending on traffic around Guwahati and Nagaon, and your exact lodge.",
        ],
      },
      {
        heading: "Route",
        paragraphs: [
          "Leave Guwahati on NH27 towards Nagaon, then continue on NH715 to Kaziranga. The park has several ranges: Central (Kohora), Western (Bagori), Eastern (Agaratoli) and Burapahar, so confirm which gate your safari starts from before you set out.",
        ],
      },
      {
        heading: "When to go",
        paragraphs: [
          "Kaziranga's safaris usually run in the dry season, roughly from November to April, and the park closes during the monsoon. Check the latest opening dates and safari bookings with the Assam Forest Department before you travel.",
        ],
      },
      {
        heading: "Which car to rent",
        paragraphs: [
          "For two people, a Swift, Dzire or i20 is comfortable on the highway. For families or groups with luggage, choose an Ertiga, Kia Carens or Innova Crysta. You can drive yourself or book a [car with driver](/car-rental-with-driver-guwahati/). See all [outstation car rental options](/outstation-car-rental-guwahati/).",
        ],
      },
      {
        heading: "Tips for the drive",
        paragraphs: [],
        list: [
          "Start early to reach in time for an afternoon safari.",
          "Highway stretches pass through animal corridors near the park; follow speed limits.",
          "Carry cash for small eateries and tea stalls along the way.",
        ],
      },
    ],
    faqs: [
      {
        question: "How far is Kaziranga from Guwahati?",
        answer: "Kaziranga's central range at Kohora is roughly 200 km from Guwahati, about 4 to 5 hours by car.",
      },
      {
        question: "Can I take a self-drive car from Guwahati to Kaziranga?",
        answer: "Yes, outstation trips are allowed for selected cars. Tell us your route when you book.",
      },
    ],
    cta: "Planning Kaziranga? Send your dates on WhatsApp for a car and a quote.",
  },
  {
    slug: "best-road-trips-from-guwahati",
    title: "Best Road Trips from Guwahati by Rental Car or Bike",
    description:
      "The best road trips from Guwahati: Shillong and Cherrapunji, Kaziranga, Pobitora, Chandubi Lake and Tawang, with distances, permits and the right car or bike.",
    h1: "Best Road Trips from Guwahati",
    published: "2026-12-01",
    updated: "2026-12-01",
    image: "/gallery/15.jpg",
    imageAlt: "Customer with a rented car on a scenic hill road outside Guwahati",
    intro: [
      "Guwahati is the gateway to the Northeast. Within a few hours you can be in the hills of Meghalaya, among rhinos in Kaziranga, or on the long mountain road to Tawang.",
      "Here are the most popular road trips from Guwahati, with approximate distances and what to know before you go. Distances are approximate; check a live map on the day.",
    ],
    sections: [
      {
        heading: "1. Shillong, Cherrapunji and Dawki (Meghalaya)",
        paragraphs: [
          "Shillong is about 100 km from Guwahati, around 3 hours by road. From Shillong, Cherrapunji (Sohra) is roughly another 55 km, and Dawki on the Umngot river is further south near the Bangladesh border. Plan 2 to 3 days to cover them comfortably. Read our [Guwahati to Shillong car rental](/guwahati-to-shillong-car-rental/) page for vehicles.",
        ],
      },
      {
        heading: "2. Kaziranga National Park",
        paragraphs: [
          "Roughly 200 km east of Guwahati, about 4 to 5 hours. Best in the dry season when safaris run. See our [Guwahati to Kaziranga road trip guide](/guides/guwahati-to-kaziranga-road-trip/).",
        ],
      },
      {
        heading: "3. Pobitora Wildlife Sanctuary",
        paragraphs: [
          "A short trip of about 50 km from Guwahati, known for its dense population of one-horned rhinos. A good half-day or day trip if you do not have time for Kaziranga.",
        ],
      },
      {
        heading: "4. Chandubi Lake",
        paragraphs: [
          "About 65 km from Guwahati, a quiet lake surrounded by hills and villages. Popular for winter picnics and an easy drive for self-drive renters.",
        ],
      },
      {
        heading: "5. Tawang (Arunachal Pradesh)",
        paragraphs: [
          "A long mountain journey of roughly 450 to 500 km that usually takes two days, with a night halt in Bomdila or Dirang, crossing Sela Pass at over 4,000 m. Indian visitors need an Inner Line Permit, which can be applied for online on the official Arunachal Pradesh eILP portal. For this route most travellers prefer a sturdy car and an experienced [driver](/car-rental-with-driver-guwahati/).",
        ],
      },
      {
        heading: "Car or bike?",
        paragraphs: [
          "Families and groups are most comfortable in a 7-seater such as the Ertiga, Carens or Innova Crysta. Riders love the Royal Enfield Himalayan for hill routes and the Classic 350 for relaxed cruising; see [bike rental in Guwahati](/bike-rental-guwahati/).",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the best weekend trip from Guwahati by car?",
        answer: "Shillong is the most popular: about 100 km and 3 hours away, with Cherrapunji and Dawki nearby for a 2 to 3 day trip.",
      },
      {
        question: "Do I need a permit to drive to Tawang?",
        answer: "Yes. Indian visitors need an Inner Line Permit for Arunachal Pradesh, available online through the official eILP portal.",
      },
    ],
    cta: "Tell us your road trip plan on WhatsApp and we will match you with the right car or bike.",
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);

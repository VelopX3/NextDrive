export type LandingFaq = { question: string; answer: string };

export type LandingPage = {
  slug: string;
  navLabel: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  body: string[];
  highlights: string[];
  vehicles: "cars" | "bikes" | "large-cars";
  vehiclesHeading: string;
  faqs: LandingFaq[];
};

export const landingPages: LandingPage[] = [
  {
    slug: "self-drive-car-rental-guwahati",
    navLabel: "Self Drive Car Rental",
    title: "Self Drive Car Rental in Guwahati from ₹1,700/day | Axom",
    description:
      "Rent a self-drive car in Guwahati from ₹1,700/day. Swift, Dzire, i20, Ertiga, Creta, Thar, Innova & more with doorstep delivery. Book on WhatsApp.",
    h1: "Self Drive Car Rental in Guwahati",
    lead: "Drive on your own terms. Rent a clean, well-maintained self-drive car in Guwahati by the day, delivered to your doorstep.",
    body: [
      "Axom Car Rental is a local self-drive car rental in Guwahati, Assam. Whether you need a small hatchback for city errands, a sedan for a business trip or a 7-seater for a family holiday, you can pick the car, set your own schedule and drive without a chauffeur.",
      "Our self-drive fleet includes the Maruti Suzuki Swift, Dzire, Ertiga and XL6, Hyundai Grand i10 Nios, Aura, i20 and Creta, Kia Carens and Seltos, Mahindra Thar and Scorpio, and Toyota Innova Crysta, Innova Hycross and Fortuner. Prices start at ₹1,700 per day.",
      "We deliver the car to your home, hotel, Guwahati Airport or Guwahati Railway Station. Self-drive cars can also be taken on outstation trips to Shillong, Kaziranga and other parts of the Northeast for selected vehicles: just tell us your route when you book.",
    ],
    highlights: [
      "Cars from ₹1,700/day",
      "Doorstep delivery in Guwahati",
      "Hatchbacks, sedans, SUVs and 7-seaters",
      "Outstation trips allowed on selected cars",
      "24/7 support on call and WhatsApp",
    ],
    vehicles: "cars",
    vehiclesHeading: "Self drive cars available in Guwahati",
    faqs: [
      {
        question: "What do I need to rent a self-drive car in Guwahati?",
        answer: "A valid driving licence and a government-issued ID such as Aadhaar, passport or PAN card. A refundable security deposit is also taken; the amount depends on the car.",
      },
      {
        question: "What is the cheapest self-drive car in Guwahati?",
        answer: "The Hyundai Grand i10 Nios starts at ₹1,700 per day and the Maruti Suzuki Swift at ₹1,800 per day.",
      },
      {
        question: "Can I take a self-drive car from Guwahati to Shillong?",
        answer: "Yes, outstation travel is allowed for selected cars. Tell us your route while booking so we can suggest the right car.",
      },
    ],
  },
  {
    slug: "car-rental-with-driver-guwahati",
    navLabel: "Car Rental with Driver",
    title: "Car Rental with Driver & Taxi Service in Guwahati | Axom",
    description:
      "Hire a car with driver in Guwahati for airport transfers, sightseeing, weddings and outstation trips. Sedans, Ertiga, Innova Crysta & Hycross. Call now.",
    h1: "Car Rental with Driver in Guwahati",
    lead: "Sit back and relax. Hire a chauffeur-driven car in Guwahati with an experienced local driver who knows the city and the hills.",
    body: [
      "Not everyone wants to drive in an unfamiliar city or on mountain roads. With Axom Car Rental's chauffeur-driven service, a private taxi in Guwahati booked for as long as you need, you get a comfortable car and a professional local driver.",
      "Book a car with driver for Guwahati Airport pick-up and drop, Kamakhya Temple and city sightseeing, business meetings, weddings and family functions, or outstation trips to Shillong, Cherrapunji, Kaziranga and Tawang.",
      "Choose from sedans like the Maruti Suzuki Dzire and Hyundai Aura, or spacious 7-seaters like the Maruti Suzuki Ertiga, Kia Carens, Toyota Innova Crysta and Innova Hycross for larger groups. Call or WhatsApp us with your date, pick-up point and route for a quote.",
    ],
    highlights: [
      "Experienced local drivers",
      "Airport and railway station transfers",
      "City sightseeing and weddings",
      "Outstation trips across the Northeast",
      "Sedans and 7-seater MUVs",
    ],
    vehicles: "cars",
    vehiclesHeading: "Cars available with driver",
    faqs: [
      {
        question: "How do I book a car with driver in Guwahati?",
        answer: "Call or WhatsApp +91 93654 87276 with your date, pick-up location, number of passengers and route, and we will confirm the car and the price.",
      },
      {
        question: "Which car is best for a family trip with a driver?",
        answer: "For 6 to 7 people, the Toyota Innova Crysta, Innova Hycross, Kia Carens or Maruti Suzuki Ertiga are the most comfortable choices.",
      },
      {
        question: "Are tolls and parking included?",
        answer: "Tolls, parking fees and interstate taxes are paid separately during the trip.",
      },
    ],
  },
  {
    slug: "bike-rental-guwahati",
    navLabel: "Bike Rental",
    title: "Bike Rental in Guwahati from ₹600/day | Royal Enfield, Activa",
    description:
      "Rent a bike or scooty in Guwahati from ₹600/day. Royal Enfield Classic 350, Himalayan, Pulsar NS200, Apache RTR 160 & Activa 125. Book on WhatsApp.",
    h1: "Bike Rental in Guwahati",
    lead: "Explore Guwahati and the Northeast on two wheels. Rent a Royal Enfield, a sports bike or a scooty by the day.",
    body: [
      "Axom Car Rental rents bikes and scooters in Guwahati for city rides, weekend getaways and long road trips. Riding is the best way to see the Brahmaputra riverfront, Shillong's hills or the road to Tawang.",
      "Pick the Royal Enfield Classic 350 for a relaxed cruise, the Royal Enfield Himalayan for hill roads and long-distance touring, the Bajaj Pulsar NS200 or TVS Apache RTR 160 for a sporty ride, or the Honda Activa 125 scooty for easy city travel.",
      "Bike rental starts at ₹600 per day for the Activa and ₹1,200 per day for the Royal Enfield Classic 350. Message us on WhatsApp with your dates to check availability.",
    ],
    highlights: [
      "Bikes from ₹600/day",
      "Royal Enfield Classic 350 and Himalayan",
      "Sports bikes and scooty on rent",
      "Ideal for Shillong and Tawang rides",
      "Book in minutes on WhatsApp",
    ],
    vehicles: "bikes",
    vehiclesHeading: "Bikes and scooters on rent in Guwahati",
    faqs: [
      {
        question: "How much does it cost to rent a Royal Enfield in Guwahati?",
        answer: "The Royal Enfield Classic 350 is ₹1,200 per day and the Royal Enfield Himalayan is ₹1,500 per day.",
      },
      {
        question: "Can I rent a scooty in Guwahati?",
        answer: "Yes, the Honda Activa 125 is available from ₹600 per day.",
      },
      {
        question: "What documents do I need to rent a bike?",
        answer: "A valid driving licence for two-wheelers and a government-issued ID such as Aadhaar, passport or PAN card.",
      },
    ],
  },
  {
    slug: "guwahati-airport-car-rental",
    navLabel: "Guwahati Airport Car Rental",
    title: "Guwahati Airport Car Rental & Taxi | Self Drive or Driver",
    description:
      "Car rental at Guwahati Airport (LGBI). Get a self-drive or chauffeur-driven car delivered at arrivals. Swift, Dzire, Ertiga, Innova & more. Book on WhatsApp.",
    h1: "Car Rental at Guwahati Airport",
    lead: "Land and drive. Get a self-drive car or a car with driver waiting for you at Lokpriya Gopinath Bordoloi International Airport, Guwahati.",
    body: [
      "Flying into Guwahati? Skip the taxi queue. Axom Car Rental delivers your rental car to Guwahati Airport (LGBI) so you can start your trip as soon as you land, whether you are heading into the city, to Shillong, or onwards to Kaziranga or Arunachal Pradesh.",
      "Share your flight number and arrival time when you book and we will plan the handover. You can choose a self-drive car or a car with a driver for an airport transfer.",
      "At the end of your trip we can collect the car at the airport too, so you can drive straight to your departure terminal.",
    ],
    highlights: [
      "Delivery at Guwahati Airport (LGBI)",
      "Self-drive or with driver",
      "Return the car at the airport",
      "Drive straight to Shillong or Kaziranga",
      "24/7 support on call and WhatsApp",
    ],
    vehicles: "cars",
    vehiclesHeading: "Cars available at Guwahati Airport",
    faqs: [
      {
        question: "Can I pick up a rental car at Guwahati Airport?",
        answer: "Yes. Share your flight details when you book and we will deliver the car to Guwahati Airport.",
      },
      {
        question: "Can I drop the car at the airport when I leave?",
        answer: "Yes, airport drop can be arranged. Tell us your departure time while booking.",
      },
      {
        question: "Can I go directly from Guwahati Airport to Shillong?",
        answer: "Yes. Shillong is about 3 to 4 hours by road from Guwahati Airport. You can drive yourself or book a car with driver.",
      },
    ],
  },
  {
    slug: "guwahati-to-shillong-car-rental",
    navLabel: "Guwahati to Shillong Car Rental",
    title: "Guwahati to Shillong Car Rental | Self Drive & Taxi | Axom",
    description:
      "Rent a car from Guwahati to Shillong, Cherrapunji and Dawki. Self-drive or with driver. Ertiga, Carens, Innova Crysta & more. Get a quote on WhatsApp.",
    h1: "Guwahati to Shillong Car Rental",
    lead: "Plan your Meghalaya trip from Guwahati. Rent a self-drive car or book a car with driver to Shillong, Cherrapunji, Dawki and Mawlynnong.",
    body: [
      "Shillong is about 100 km from Guwahati, roughly a 3 hour drive on the Guwahati–Shillong road (NH6). It is the most popular road trip from Guwahati, and the gateway to Cherrapunji (Sohra), Dawki, Mawlynnong and the living root bridges.",
      "Axom Car Rental offers both options for a Meghalaya trip: a self-drive car so you can explore at your own pace, or a car with an experienced driver who knows the hill roads. For families and groups, 7-seaters like the Ertiga, Carens and Innova Crysta are the most comfortable.",
      "Tell us your dates, the places you want to cover and the number of travellers, and we will suggest the right car and share a quote on WhatsApp.",
    ],
    highlights: [
      "Self-drive or with driver",
      "Shillong, Cherrapunji, Dawki, Mawlynnong",
      "One-way, round trip or multi-day",
      "7-seaters for families and groups",
      "Pick-up from Guwahati Airport or city",
    ],
    vehicles: "large-cars",
    vehiclesHeading: "Popular cars for a Shillong trip",
    faqs: [
      {
        question: "How far is Shillong from Guwahati by car?",
        answer: "Shillong is about 100 km from Guwahati and takes around 3 hours by road, depending on traffic.",
      },
      {
        question: "Which car is best for a Guwahati to Shillong trip?",
        answer: "For couples, a Swift, Dzire or i20 is enough. For families and groups, choose an Ertiga, Kia Carens, Innova Crysta or Innova Hycross.",
      },
      {
        question: "Can I take a self-drive car to Meghalaya?",
        answer: "Yes, outstation travel is allowed for selected cars. Tell us your route while booking.",
      },
    ],
  },
  {
    slug: "outstation-car-rental-guwahati",
    navLabel: "Outstation Car Rental",
    title: "Outstation Car Rental from Guwahati | Shillong, Kaziranga",
    description:
      "Outstation car rental from Guwahati to Shillong, Kaziranga, Tawang and across the Northeast. Self-drive or with driver, 5 and 7-seaters. Quote on WhatsApp.",
    h1: "Outstation Car Rental from Guwahati",
    lead: "Road trips across the Northeast start in Guwahati. Rent a self-drive car or a car with driver for Meghalaya, Kaziranga, Arunachal Pradesh and beyond.",
    body: [
      "Axom Car Rental offers outstation car rental from Guwahati for one-way trips, round trips and multi-day tours. Choose a compact car for two, or a 7-seater like the Maruti Suzuki Ertiga, Kia Carens or Toyota Innova Crysta for families and groups.",
      "Popular routes include Guwahati to Shillong (about 100 km), Cherrapunji and Dawki in Meghalaya, Kaziranga National Park (roughly 200 km), Pobitora, Manas and the long mountain road to Tawang in Arunachal Pradesh, which needs an Inner Line Permit for most Indian visitors.",
      "Outstation travel is allowed for selected self-drive cars, and every route can also be booked with an experienced driver. Tell us your dates, places and number of travellers on WhatsApp and we will suggest the right car and share a quote.",
    ],
    highlights: [
      "One-way, round trip or multi-day",
      "Self-drive or with driver",
      "Meghalaya, Kaziranga, Arunachal and more",
      "5-seaters and 7-seater MUVs",
      "Pick-up from Guwahati Airport or city",
    ],
    vehicles: "cars",
    vehiclesHeading: "Cars for outstation trips from Guwahati",
    faqs: [
      {
        question: "Can I take a rental car outside Assam?",
        answer: "Yes, outstation travel is allowed for selected cars. Tell us your route while booking so we can suggest the right vehicle and help with permits where required.",
      },
      {
        question: "Do I need a permit to drive to Tawang or Arunachal Pradesh?",
        answer: "Most Indian visitors need an Inner Line Permit (ILP) for Arunachal Pradesh, which can be applied for online on the official eILP portal.",
      },
      {
        question: "Are tolls and interstate taxes included?",
        answer: "No. Tolls, parking fees and interstate taxes are paid separately during the trip.",
      },
    ],
  },
];

export const getLandingPage = (slug: string) => landingPages.find((p) => p.slug === slug);

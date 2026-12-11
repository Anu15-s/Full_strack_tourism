const mongoose = require("mongoose");
require("dotenv").config();
const Place = require("./models/Place");

// This helper creates a Google Maps search link from a place name.
const map = (query) =>
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query);

// This list contains the tourism places shown by the website.
const places = [
  {
    name: "Unkal Lake",
    category: "Park",
    description: "Unkal Lake is a peaceful waterfront in Hubballi with walking paths and open views.\nVisitors can enjoy a relaxed lakeside walk, especially in the early morning or evening.",
    image: "/images/unkal-lake-1.jpg",
    timings: "Open daily; visit during daylight. Boating hours may vary.",
    mapLink: map("Unkal Lake, Hubballi, Karnataka"),
  },
  {
    name: "Chandramouleshwara Temple",
    category: "Temple",
    description: "This historic Shiva temple is known for its Western Chalukya stone architecture and carved details.\nIt is a protected heritage site located near Unkal Lake.",
    image: "/images/chandramouleshwara-temple-1.jpg",
    timings: "Daily, 6:00 AM–11:00 AM and 5:00 PM–7:30 PM.",
    mapLink: map("Chandramouleshwara Temple, Unkal, Hubballi, Karnataka"),
  },
  {
    name: "Nrupatunga Betta",
    category: "Park",
    description: "Nrupatunga Betta is a popular hilltop viewpoint in Hubballi with wide views across the city.\nThe landscaped hill is ideal for a short walk and a calm evening visit.",
    image: "/images/nrupatunga-betta-1.jpg",
    timings: "Daily, 6:00 AM–7:30 PM.",
    mapLink: map("Nrupatunga Betta, Hubballi, Karnataka"),
  },
  {
    name: "Shri Siddharoodha Math",
    category: "Temple",
    description: "Shri Siddharoodha Math is an important spiritual centre dedicated to Shri Siddharoodha Swami.\nVisitors come to pray, attend devotional activities, and see the temple complex.",
    image: "/images/shri-siddharoodha-math-1.jpg",
    timings: "Daily, approximately 6:00 AM–6:00 PM.",
    mapLink: map("Shri Siddharoodha Math, Hubballi, Karnataka"),
  },
  {
    name: "Sadhankeri Park",
    category: "Park",
    description: "Sadhankeri Park is a green public recreation area in Dharwad near Sadhankeri Lake.\nIts quiet paths and trees make it a pleasant place for a relaxed walk.",
    image: "/images/sadhankeri-park-1.jpg",
    timings: "Open daily; local park hours may vary.",
    mapLink: map("Sadhankeri Park, Dharwad, Karnataka"),
  },
  {
    name: "Indira Gandhi Glass House Garden",
    category: "Park",
    description: "This garden in Hubballi has landscaped grounds and a glasshouse used for public events.\nSeasonal flower displays make it a pleasant stop for families and visitors.",
    image: "/images/indira-gandhi-glass-house-garden-1.jpg",
    timings: "Garden hours vary; confirm locally before visiting.",
    mapLink: map("Indira Gandhi Glass House Garden, Hubballi, Karnataka"),
  },
  {
    name: "Dajibanpeth Market",
    category: "Shopping",
    description: "Dajibanpeth is a busy traditional shopping area in old Hubballi.\nLocal shops sell clothing, household goods, food items, and everyday essentials.",
    image: "/images/dajibanpeth-market-1.jpg",
    timings: "Most shops are open during the day and early evening.",
    mapLink: map("Dajibanpeth Market, Hubballi, Karnataka"),
  },
  {
    name: "Tolla Keri",
    category: "Shopping",
    description: "Tolla Keri is a well-known local market area in Hubballi.\nVisitors can explore nearby shops, street food, and everyday household products.",
    image: "/images/tolla-keri-1.jpg",
    timings: "Most shops are open during the day and early evening.",
    mapLink: map("Tolla Keri, Hubballi, Karnataka"),
  },
  {
    name: "ISKCON Temple Hubballi",
    category: "Temple",
    description: "ISKCON Temple Hubballi is a spiritual centre for Krishna worship and cultural programs.\nVisitors can attend darshan and learn about the temple's activities.",
    image: "/images/iskcon-temple-hubballi-1.jpg",
    timings: "Temple timings vary; check locally before visiting.",
    mapLink: map("ISKCON Temple, Hubballi, Karnataka"),
  },
  {
    name: "Inorbit Mall Hubballi",
    category: "Shopping",
    description: "Inorbit Mall Hubballi is a modern shopping destination with stores, dining, and entertainment.\nIt is a convenient place for shopping and spending time with family.",
    image: "/images/inorbit-mall-hubballi-1.jpg",
    timings: "Usually open during the day and evening.",
    mapLink: map("Inorbit Mall, Hubballi, Karnataka"),
  },
  {
    name: "U Mall",
    category: "Shopping",
    description: "U Mall, also known as Urban Oasis Mall, is a popular shopping centre in Hubballi.\nIt offers shops, restaurants, and spaces for leisure and entertainment.",
    image: "/images/u-mall-1.jpg",
    timings: "Usually open during the day and evening.",
    mapLink: map("Urban Oasis Mall, Hubballi, Karnataka"),
  },
  {
    name: "Dharwad Pedha Shops",
    category: "Food",
    description: "Dharwad pedha shops are famous for the city's traditional milk sweet.\nVisitors can taste fresh pedha and buy neatly packed boxes as souvenirs.",
    image: "/images/dharwad-pedha-shops-1.jpg",
    timings: "Most shops are open during the day and evening.",
    mapLink: map("Dharwad Pedha Shops, Dharwad, Karnataka"),
  },
];

// This function clears old places and adds the new seed data.
async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Place.deleteMany({});
    await Place.insertMany(places);
    console.log("Seeded " + places.length + " places");
  } catch (error) {
    console.error("Could not seed places:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

// Run the seed function when this file is started.
seed();

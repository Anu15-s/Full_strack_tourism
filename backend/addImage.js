const mongoose = require("mongoose");
require("dotenv").config();
const Place = require("./models/Place");

// Connect to MongoDB before updating the temple images.
mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    // Update only the Chandramouleshwara Temple record.
    await Place.updateOne(
      { name: "Chandramouleshwara Temple" },
      {
        image: "/images/chandramouleshwara-temple.jpg",
        gallery: [
          "/images/Chandramouleshwar-Temple-Hubli2.jpg",
          "/images/chandramoleshwara3.jpg",
        ],
      }
    );
    console.log("Images updated");
    process.exit();
  })
  .catch((err) => {
    // Stop the script clearly if the database update fails.
    console.log(err);
    process.exit(1);
  });
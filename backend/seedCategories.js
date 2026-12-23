const path = require("path");

require("dotenv").config({
  path: path.resolve(__dirname, "../.env"),
});

require("./db");

const mongoose = require("mongoose");
const Category = require("./models/category");

const categories = [
  "General",
  "Airlines",
  "Argentina",
  "Australia",
  "Bali",
  "Berlin",
  "Brazil",
  "Canada",
  "Chile",
  "Colombia",
  "Costa Rica",
  "Egypt",
  "France",
  "Greece",
  "Guatemala",
  "India",
  "Italy",
  "Mexico",
  "New Zealand",
  "Peru",
  "Philippines",
  "South Africa",
  "Spain",
  "Thailand",
  "United Kingdom",
  "USA",
  "LGBTQ",
  "BIPOC",
];

async function seedCategories() {
  try {
    for (const name of categories) {
      await Category.updateOne(
        { normalizedName: name.toLowerCase() },
        {
          $setOnInsert: {
            name,
            normalizedName: name.toLowerCase(),
          },
        },
        { upsert: true },
      );
    }

    console.log("Categories seeded successfully!");
  } catch (err) {
    console.error("Error seeding categories:", err);
  } finally {
    await mongoose.connection.close();
  }
}

seedCategories();

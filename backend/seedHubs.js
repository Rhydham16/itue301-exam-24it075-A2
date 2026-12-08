require("dotenv").config();
const mongoose = require("mongoose");
const Hub = require("./models/Hub");

const seedHubs = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Hub.deleteMany({});

    await Hub.insertMany([
      { name: "Valsad Central Hub", city: "Valsad", pincode: "396001", isOperational: true },
      { name: "Surat Main Hub", city: "Surat", pincode: "395003", isOperational: true },
      { name: "Mumbai Central Hub", city: "Mumbai", pincode: "400001", isOperational: false }
    ]);

    console.log("3 hubs seeded successfully");
  } catch (error) {
    console.error(error.message);
  } finally {
    await mongoose.disconnect();
  }
};

seedHubs();

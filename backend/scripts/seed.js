import mongoose from "mongoose";
import bcrypt from "bcrypt";
import dotenv from "dotenv";

import User from "../models/User.js";
import Officer from "../models/Officer.js";

dotenv.config();

const seed = async () => {
  try {
    const MONGO_URL =
      "mongodb+srv://atharva_admin:iGZOCTDREARtY2Oa@cluster01.zoalliw.mongodb.net/intellifir?retryWrites=true&w=majority";

    await mongoose.connect(MONGO_URL);

    console.log("Connected to MongoDB");

    // Remove existing seed users
    await User.deleteMany({
      email: "atharva2003chavan@gmail.com",
    });

    await Officer.deleteMany({
      email: "atharva2003chavan@gmail.com",
    });

    const hashedPassword = await bcrypt.hash("12345678", 10);

    const user = await User.create({
      firstName: "Atharva",
      lastName: "Chavan",
      email: "atharva2003chavan@gmail.com",
      password: hashedPassword,
    });

    const officer = await Officer.create({
      firstName: "Atharva",
      lastName: "Chavan",
      email: "atharva2003chavan@gmail.com",
      password: hashedPassword,
      role: "admin",
      badgeNumber: "MH001",
      rank: "Inspector",
      stationAssigned: "Satara Police Station",
      phoneNumber: "9876543210",
    });

    console.log("User created:", user.email);
    console.log("Officer created:", officer.email);

    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seed();

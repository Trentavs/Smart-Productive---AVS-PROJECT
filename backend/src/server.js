/* require("dotenv").config();
const app = require("./app");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
}); */

import { createApp } from "./app.js";
import { connectDb } from "./config/db.js";
import { env } from "./config/env.js";

async function start() {
  try {
    // Connect to database
    await connectDb();
    console.log("✅ Database connected");

    // Create app
    const app = createApp();

    // Start server
    app.listen(env.port, () => {
      console.log(`🚀 API running on http://localhost:${env.port}`);
    });

  } catch (err) {
    console.error("❌ Fatal startup error:", err);
    process.exit(1);
  }
}

start();
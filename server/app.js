const express = require("express");
const cors = require("cors");
const connectDb = require("./db/connect");
const path = require("path");
const cookieParser = require("cookie-parser");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const app = express();
const route = require("./routes/route");
app.use("/service", express.static(path.join(__dirname, "service")));

//middleware
const allowedOrigins = new Set(
  ["http://localhost:3000", process.env.CLIENT_URL].filter(Boolean)
);
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.has(origin)) return callback(null, true);
      return callback(new Error("Origin not allowed by CORS."));
    },
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

app.use("/api/v1", route);

const start = async () => {
  try {
    const mongoUrl = process.env.MONGO_URL || process.env.MANGO_URL;
    if (!mongoUrl) {
      throw new Error("Set MONGO_URL in server/.env before starting the server.");
    }

    await connectDb(mongoUrl);
    const port = Number(process.env.PORT) || 3001;
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  }
};

start();

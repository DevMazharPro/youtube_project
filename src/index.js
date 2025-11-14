import dotenv from "dotenv";
import connectDb from "./db/connection.js";
import { app } from "./app.js";
import userRoutes from "./routes/user.routes.js";
dotenv.config();

connectDb()
  .then(() => {
    app.listen(process.env.PORT || 8000, () => {
      console.log(`server is running at port : ${process.env.PORT}`);
    });
    console.log("Hogaya Connect Bhai!!!!");
  })
  .catch((err) => {
    console.log("Phirse try kar :((((", err);
  });

// ROUTES
app.use("/api/v1/user", userRoutes);

export default app;


// const mongoose = require("mongoose");
// const express = require("express");
// const app = express();
// const dbname = require("./constants")
// (async () => {
//   try {
//     await mongoose.connect(`${process.env.MONGODB_URI}/${dbname}`);
//     app.on("Error", () => {
//       console.log("Not talking");
//     });
//     app.listen(process.env.PORT, () => {
//       console.log(`Port is listening on ${process.env.PORT}`);
//     });
//   } catch (error) {
//     console.error("Error", error);
//     throw err;
//   }
// })();

import express from "express";
const app = express();

import playlistsRouter from "./routes/playlists";
import tracksRouter from "./routes/tracks";

//LOGGER
//run this for every request
app.use((request, response, next) => {
  console.log(`${request.method} ${request.path}`);
  next(); // move our middleware
});

//BODY PARSER => need when doing POST request
app.use(express.json());

//ROUTES
app.use("/playlists", playlistsRouter);
app.use("/tracks", tracksRouter);

//ERROR HANDLING MIDDLEWARE
//should go immediately after ROUTES
app.use((error, request, response, next) => {
  console.error("There was an error:", error);
  response.status(500).send("Something went wrong!");
});

export default app;

import express from "express";
const router = express.Router();
export default router;

import { getTracks, getTrackById } from "#db/queries/tracks";

//GET /tracks sends array of all tracks
router.get("/", async (req, res) => {
  const tracks = await getTracks();
  res.send(tracks);
});

//GET /tracks/:id sends track specified by id
router.get("/:id", async (request, response) => {
  const { id } = request.params;

  //if id is NOT A NUMBER
  if (isNaN(Number(id))) {
    return response.status(400).send("Invalid track id");
  }

  //comes after, if NAN
  //check if it exists
  const track = await getTrackById(Number(id));

  if (!track) {
    return response.status(404).send(`File with id ${id} was not found`);
  }
  response.send(track);
});

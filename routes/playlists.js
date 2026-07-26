import express from "express";
const router = express.Router();
export default router;

import {
  getPlaylists,
  getPlaylistById,
  getTracksByPlaylistId,
  getTrackInPlaylist,
  createPlaylists,
  createTrackInPlaylist,
} from "#db/queries/playlists";

import { getTrackById } from "#db/queries/tracks";

//GET /playlists sends array of all playlists
router.get("/", async (request, response) => {
  const playlists = await getPlaylists();

  return response.send(playlists);
});

//GET /playlists/:id sends playlist specified by id
router.get("/:id", async (request, response) => {
  const { id } = request.params;

  //if id is NOT A NUMBER
  if (isNaN(Number(id))) {
    return response.status(400).send("Invalid playlist id");
  }

  //check if playlist exists
  const playlist = await getPlaylistById(Number(id));
  if (!playlist) {
    return response.status(404).send(`Playlist with id ${id} was not found`);
  }

  return response.send(playlist);
});

//GET playlists/ :id/tracks sends all tracks in a playlist
router.get("/:id/tracks", async (request, response) => {
  const { id } = request.params;

  //if id is NOT A NUMBER
  if (isNaN(Number(id))) {
    return response.status(400).send("Invalid playlist id");
  }

  const playlist = await getPlaylistById(Number(id));
  if (!playlist) {
    return response.status(404).send("Playlist not found.");
  }

  const tracks = await getTracksByPlaylistId(Number(id));

  return response.send(tracks);
});

//POST /playlists creates a new empty playlist

router.post("/", async (request, response) => {
  if (!request.body) return response.status(400).send("Request body required.");

  const { name, description } = request.body;
  if (!name || !description) {
    return response
      .status(400)
      .send("Request body needs: name and description");
  }

  const playlist = await createPlaylists(name, description);
  response.status(201).send(playlist);
});

//POST /playlists/:id/tracks adds a new track to the playlist
//trackId should be sent in request body
//Sends the created playlist_track with status 201
router.post("/:id/tracks", async (request, response) => {
  if (!request.body) return response.status(400).send("Request body required.");

  //get playlistID
  const playlistId = Number(request.params.id); //converts values into numbers

  //trackId sent in request body
  const { trackId } = request.body;

  //check trackId in request body
  if (!trackId) {
    return response.status(400).send("Request body needs trackId");
  }

  //check playlistId number first
  if (isNaN(playlistId)) {
    return response.status(400).send("Invalid playlist id");
  }

  const trackIdNumber = Number(trackId);

  //if trackId is not a number
  if (isNaN(trackIdNumber)) {
    return response.status(400).send("Invalid track id");
  }

  //check is playlist exists
  const playlist = await getPlaylistById(playlistId);

  if (!playlist) {
    return response.status(404).send("Playlist not found.");
  }

  //check if track exists in the playlist
  const track = await getTrackById(trackIdNumber);

  if (!track) {
    return response.status(400).send("Track does not exist");
  }

  //checks if playlist exists
  const existingTrackPlaylist = await getTrackInPlaylist(
    playlistId,
    trackIdNumber,
  );

  if (existingTrackPlaylist) {
    return response.status(400).send("Track is already in playlist.");
  }

  //sends existing track to existing playlist with 201
  const playlistTrack = await createTrackInPlaylist(playlistId, trackIdNumber);
  return response.status(201).send(playlistTrack);
});

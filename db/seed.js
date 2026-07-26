import db from "#db/client";
import { faker } from "@faker-js/faker";

import { createTrack } from "#db/queries/tracks";
import { createPlaylists } from "#db/queries/playlists";
import { createTracksInPlaylist } from "#db/queries/playlists_tracks";

async function seed() {
  console.log("🌱 Seeding Database");
  // TODO
  await db.connect();

  //20 tracks

  const tracks = [];
  for (let i = 0; i < 20; i++) {
    const track = await createTrack({
      name: faker.music.songName(),
      duration_ms: faker.number.int({ min: 1, max: 5 }),
    });
    tracks.push(track);
  }

  //10 playlists
  const playlists = [];
  for (let i = 0; i < 10; i++) {
    const playlist = await createPlaylists({
      name: faker.music.album(),
      description: faker.music.genre(),
    });
    playlists.push(playlist);
  }

  //15 playlists_tracks
  // Since tracks is an array (not a single object),
  // tracks.id is undefined. use an index like tracks[i].id
  for (let i = 0; i < 15; i++) {
    await createTracksInPlaylist({
      track_id: tracks[i].id,
      playlist_id: playlists[i % playlists.length].id, //[i] use playlist from arraay
    }); //means: "Pick a playlist that exists, then give me its ID."
    //.length tells you how many items are inside an array.
    // Pick a playlist from my list, and give me that playlist's ID. If I reach
    // the end of the list, start back at the beginning.
    // Use the current loop number, but make sure it stays within the number of playlists I actually have.

    //.length = how many things are in my list
    //% = start over when I reach the end
    //.id = give me the database ID of that item
  }

  await db.end();
  console.log("🌱 Database seeded.");
}
await seed();

import db from "#db/client";

export async function createTrack({ name, duration_ms }) {
  const sql = `
    INSERT INTO tracks
    (name, duration_ms)
    VALUES
    ($1, $2)
    RETURNING *`;
  const {
    rows: [track],
  } = await db.query(sql, [name, duration_ms]);
  return track;
}

export async function getTracks() {
  const sql = `
  SELECT *
  FROM tracks
  `;
  const { rows: tracks } = await db.query(sql);
  return tracks;
}

export async function getTrackById(id) {
  const sql = `
  SELECT *
  FROM tracks
  WHERE id = $1
  `;
  const { rows } = await db.query(sql, [id]);
  return rows[0];
}

export async function getTracksByPlaylistId(id) {
  const sql = `
  SELECT DISTINCT tracks.*
  FROM playlists 
   JOIN  playlists_tracks
    ON playlists.id = playlists_tracks.playlist_id
    JOIN tracks 
    ON tracks.id = playlists_tracks.track_id 
  WHERE playlists.id = $1;
  `;
  const { rows: tracks } = await db.query(sql, [id]);
  return tracks;
}
//staart with playlists table
//FROM playlists

//connect each playlist to the rows in the join table
//JOIN  playlists_tracks
//   ON playlists.id = playlists_tracks.playlist_id

// Connect those rows to the actual tracks.
//JOIN tracks
//ON tracks.id = playlists_tracks.track_id

//Only return tracks for the playlist whose ID was
// passed into the function.
//WHERE playlists.id = $1

import db from "#db/client";

export async function createPlaylists(name, description) {
  const sql = `
    INSERT INTO playlists
    (name, description)
    VALUES
    ($1, $2 )
    RETURNING *`;
  const { rows } = await db.query(sql, [name, description]);
  return rows[0];
}

export async function getPlaylists() {
  const sql = `
  SELECT *
  FROM playlists
  `;
  const { rows: playlists } = await db.query(sql);
  return playlists;
}

//get playlist by id
export async function getPlaylistById(id) {
  const sql = `
  SELECT *
  FROM playlists
  WHERE id = $1
  `;
  const { rows } = await db.query(sql, [id]);
  return rows[0];
}

//get tracks by id in playlist
export async function getTracksByPlaylistId(playlistId) {
  const sql = `
  SELECT tracks.*
  FROM tracks 
  JOIN playlists_tracks
  ON tracks.id = playlists_tracks.track_id
  WHERE playlists_tracks.playlist_id = $1

  `;
  const { rows } = await db.query(sql, [playlistId]);

  return rows;
}

//get track in the playlist
export async function getTrackInPlaylist(playlistId, trackId) {
  const sql = `
  SELECT *
  FROM playlists_tracks
  WHERE playlist_id = $1
  AND track_id = $2
  `;
  const { rows } = await db.query(sql, [playlistId, trackId]);
  return rows[0];
}

//create a new playlist
export async function createTrackInPlaylist(playlistId, trackId) {
  const sql = `
  INSERT INTO playlists_tracks (playlist_id, track_id)
  VALUES ($1, $2)
  RETURNING *;
  `;
  const { rows } = await db.query(sql, [playlistId, trackId]);
  return rows[0];
}

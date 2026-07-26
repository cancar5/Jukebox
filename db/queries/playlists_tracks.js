import db from "#db/client";

export async function createTracksInPlaylist({ track_id, playlist_id }) {
  const sql = `
  INSERT INTO playlists_tracks
    (track_id, playlist_id)
  VALUES
    ($1, $2)
  RETURNING *
  `;
  const values = [track_id, playlist_id];
  const { rows } = await db.query(sql, values);
  return rows[0];
}

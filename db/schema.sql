-- TODO
DROP TABLE IF EXISTS playlists_tracks; -- //drop children before you drop parent
DROP TABLE IF EXISTS tracks;
DROP TABLE IF EXISTS playlists;


CREATE TABLE playlists (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT NOT NULL
);

CREATE TABLE tracks (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    duration_ms INTEGER NOT NULL
);

CREATE TABLE playlists_tracks (
    id SERIAL PRIMARY KEY,
    playlist_id INTEGER NOT NULL REFERENCES playlists(id) ON DELETE CASCADE,
    track_id INTEGER UNIQUE NOT NULL REFERENCES tracks(id) ON DELETE CASCADE,
    UNIQUE (playlist_id, track_id)

);

-- Each track can only be in a playlist once. (Use a unique constraint!)

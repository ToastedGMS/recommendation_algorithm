import compare from './compare.js';
import updateTaste from './rate.js';
export function createEmptyTaste() {
    return {
        danceability: 0,
        energy: 0,
        valence: 0,
        acousticness: 0,
        instrumentalness: 0,
        speechiness: 0,
        liveness: 0,
        tempo: 0,
        loudness: 0,
        mode: 0,
    };
}
export function rateSong(songs, user, songId, action, readSongs) {
    const song = songs.find((s) => s.id === songId);
    if (!song)
        return;
    user.taste = updateTaste(user.taste, song.features, action);
    readSongs.push(songId);
}
export function recommend(songs, user, readSongs, limit = 8) {
    return songs
        .filter((song) => !readSongs.includes(song.id))
        .map((song) => ({
        song,
        score: compare(user.taste, song.features),
    }))
        .sort((first, second) => second.score - first.score)
        .slice(0, limit);
}

import songs from './data.json';
import compare from './compare';
import updateTaste from './rate';
function rateSong(user, songId, action, readSongs) {
    const song = songs.find((song) => song.id === songId);
    user.taste = updateTaste(user.taste, song.features, action);
    readSongs.push(songId);
}
function recommend(user, readSongs, limit = 5) {
    return songs
        .filter((song) => !readSongs.includes(song.id))
        .map((song) => ({
        song,
        score: compare(user.taste, song.features),
    }))
        .sort((first, second) => second.score - first.score)
        .slice(0, limit);
}
export default function main() {
    const user = {
        id: 1,
        name: 'Name',
        taste: {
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
        },
    };
    const readSongs = [];
    // Example ratings: like two 90s rock songs, dislike an electronic dance track
    rateSong(user, 1, '+', readSongs); // Champagne Supernova - Oasis
    rateSong(user, 4, '+', readSongs); // Creep - Radiohead
    rateSong(user, 6, '-', readSongs); // Around the World - Daft Punk
    const recommendations = recommend(user, readSongs, 5);
    console.log(`Top recommendations for ${user.name}:`);
    recommendations.forEach(({ song, score }, index) => {
        console.log(`${index + 1}. ${song.title} (score: ${score.toFixed(3)})`);
    });
}
main();

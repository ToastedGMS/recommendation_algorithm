export default function compare(userTaste, songFeatures) {
    const dotProduct = userTaste.rock * songFeatures.rock +
        userTaste.electronic * songFeatures.electronic +
        userTaste.acoustic * songFeatures.acoustic +
        userTaste.energy * songFeatures.energy +
        userTaste.valence * songFeatures.valence +
        userTaste.danceability * songFeatures.danceability +
        userTaste['90s'] * songFeatures['90s'];
    const magnitudeA = Math.sqrt(userTaste.rock * userTaste.rock +
        userTaste.electronic * userTaste.electronic +
        userTaste.acoustic * userTaste.acoustic +
        userTaste.energy * userTaste.energy +
        userTaste.valence * userTaste.valence +
        userTaste.danceability * userTaste.danceability +
        userTaste['90s'] * userTaste['90s']);
    const magnitudeB = Math.sqrt(songFeatures.rock * songFeatures.rock +
        songFeatures.electronic * songFeatures.electronic +
        songFeatures.acoustic * songFeatures.acoustic +
        songFeatures.energy * songFeatures.energy +
        songFeatures.valence * songFeatures.valence +
        songFeatures.danceability * songFeatures.danceability +
        songFeatures['90s'] * songFeatures['90s']);
    if (magnitudeA * magnitudeB === 0) {
        return 0;
    }
    else {
        return dotProduct / (magnitudeA * magnitudeB);
    }
}

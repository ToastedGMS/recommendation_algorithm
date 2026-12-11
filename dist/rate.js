export default function updateTaste(currentTaste, songFeatures, action) {
    const sign = action === '+' ? 1 : -1;
    return {
        rock: currentTaste.rock + songFeatures.rock * sign,
        electronic: currentTaste.electronic + songFeatures.electronic * sign,
        acoustic: currentTaste.acoustic + songFeatures.acoustic * sign,
        energy: currentTaste.energy + songFeatures.energy * sign,
        valence: currentTaste.valence + songFeatures.valence * sign,
        danceability: currentTaste.danceability + songFeatures.danceability * sign,
        '90s': currentTaste['90s'] + songFeatures['90s'] * sign,
    };
}

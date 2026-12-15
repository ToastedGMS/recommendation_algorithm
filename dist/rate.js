export default function updateTaste(currentTaste, songFeatures, action) {
    const sign = action === '+' ? 1 : -1;
    return Object.keys(currentTaste).reduce((updated, key) => {
        updated[key] = currentTaste[key] + songFeatures[key] * sign;
        return updated;
    }, {});
}

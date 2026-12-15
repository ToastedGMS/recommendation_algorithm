export default function updateTaste(currentTaste, songFeatures, action) {
    const sign = action === '+' ? 1 : -0.25;
    return Object.keys(currentTaste).reduce((updated, key) => {
        const centeredFeature = songFeatures[key] - 0.5;
        updated[key] = currentTaste[key] + centeredFeature * sign;
        return updated;
    }, {});
}

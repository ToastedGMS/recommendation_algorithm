import { AudioFeatures } from './types';

export default function updateTaste(
	currentTaste: AudioFeatures,
	songFeatures: AudioFeatures,
	action: '+' | '-',
): AudioFeatures {
	const sign = action === '+' ? 1 : -0.25;

	return (Object.keys(currentTaste) as (keyof AudioFeatures)[]).reduce(
		(updated, key) => {
			const centeredFeature = songFeatures[key] - 0.5;
			updated[key] = currentTaste[key] + centeredFeature * sign;
			return updated;
		},
		{} as AudioFeatures,
	);
}

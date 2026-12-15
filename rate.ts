import { AudioFeatures } from './types';

export default function updateTaste(
	currentTaste: AudioFeatures,
	songFeatures: AudioFeatures,
	action: '+' | '-',
): AudioFeatures {
	const sign = action === '+' ? 1 : -1;

	return (Object.keys(currentTaste) as (keyof AudioFeatures)[]).reduce(
		(updated, key) => {
			updated[key] = currentTaste[key] + songFeatures[key] * sign;
			return updated;
		},
		{} as AudioFeatures,
	);
}

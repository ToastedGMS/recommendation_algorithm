import { AudioFeatures } from './types';

export default function compare(
	userTaste: AudioFeatures,
	songFeatures: AudioFeatures,
): number {
	const keys = Object.keys(userTaste) as (keyof AudioFeatures)[];

	let dotProduct = 0;
	let sumSqA = 0;
	let sumSqB = 0;

	for (const key of keys) {
		const a = userTaste[key];
		const b = songFeatures[key] - 0.5;

		dotProduct += a * b;
		sumSqA += a * a;
		sumSqB += b * b;
	}

	const magnitudeA = Math.sqrt(sumSqA);
	const magnitudeB = Math.sqrt(sumSqB);

	if (magnitudeA === 0 || magnitudeB === 0) {
		return 0;
	}

	return dotProduct / (magnitudeA * magnitudeB);
}

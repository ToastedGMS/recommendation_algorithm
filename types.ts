export interface AudioFeatures {
	rock: number;
	electronic: number;
	acoustic: number;
	energy: number;
	valence: number;
	danceability: number;
	'90s': number;
}

// we start out by defining a user with the same tastes as the song characteristics.
// Then, for each song liked or disliked by the user, that will reflect ontheir taste. This taste then gets compared to each song in order to create a recommendation list for the user.

export interface User {
	id: number;
	name: string;
	taste: AudioFeatures;
}

export interface Song {
	id: number;
	title: string;
	features: AudioFeatures;
}

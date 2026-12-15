import songs from './data.json';
import compare from './compare';
import updateTaste from './rate';
import { User } from './types';

function rateSong(
	user: User,
	songId: number,
	action: '+' | '-',
	readSongs: number[],
): void {
	const song = songs.find((song) => song.id === songId)!;
	user.taste = updateTaste(user.taste, song.features, action);
	readSongs.push(songId);
}

function recommend(user: User, readSongs: number[], limit = 5) {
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
	const user: User = {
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
}

main();

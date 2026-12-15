import { createEmptyTaste, rateSong, recommend } from './engine.js';
const featureNames = [
    'danceability',
    'energy',
    'valence',
    'acousticness',
    'instrumentalness',
    'speechiness',
    'liveness',
    'tempo',
    'loudness',
    'mode',
];
const translations = {
    en: {
        pageTitle: 'Music Recommendation Algorithm',
        pageSubtitle: 'Rate random songs to watch how your taste vector shifts and how cosine similarity re-ranks the catalog in real time.',
        profileHeading: '1. User Profile',
        namePlaceholder: 'Enter your name',
        startButton: 'Start / Rename',
        resetButton: 'Reset Taste',
        rateHeading: '2. Rate This Random Song',
        likeButton: 'Like (+)',
        dislikeButton: 'Dislike (-)',
        skipButton: 'Skip',
        allRatedMessage: 'You have rated every song in the catalog! Click "Reset Taste" to start over.',
        tasteHeading: '3. Your Live Taste Vector',
        tasteDescription: "Liking adds the song's features; disliking subtracts them.",
        initialActionNote: 'No ratings yet. All taste values start at 0.',
        resetActionNote: 'Taste reset to 0 across all features.',
        recommendationsHeading: '4. Live Recommendations (Top 8 by Cosine Similarity)',
        zeroTasteHint: 'Your taste vector is currently 0 across all features, so every song scores 0.000. Like or dislike a song to start ranking.',
        recommendationsHint: (name, remaining) => `Showing top matches for ${name} out of ${remaining} unrated songs:`,
        userSummary: (name, ratedCount, totalCount) => `Active user: ${name} | Songs rated: ${ratedCount} / ${totalCount}`,
        scoreLabel: 'Score',
        likedNote: (title) => `Liked "${title}" — its features were added to your taste vector, and cosine similarity re-ranked the remaining songs.`,
        dislikedNote: (title) => `Disliked "${title}" — its features were subtracted from your taste vector, and cosine similarity re-ranked the remaining songs.`,
        loadError: 'Could not load data.json. Serve this folder with a local web server (for example: python3 -m http.server) rather than opening the file directly.',
        features: {
            danceability: 'danceability',
            energy: 'energy',
            valence: 'valence',
            acousticness: 'acousticness',
            instrumentalness: 'instrumentalness',
            speechiness: 'speechiness',
            liveness: 'liveness',
            tempo: 'tempo',
            loudness: 'loudness',
            mode: 'mode',
        },
    },
    pt: {
        pageTitle: 'Algoritmo de Recomendação Musical',
        pageSubtitle: 'Avalie músicas aleatórias para ver como seu vetor de gosto muda e como a similaridade de cosseno reordena o catálogo em tempo real.',
        profileHeading: '1. Perfil do Usuário',
        namePlaceholder: 'Digite seu nome',
        startButton: 'Iniciar / Renomear',
        resetButton: 'Resetar Gosto',
        rateHeading: '2. Avalie Esta Música Aleatória',
        likeButton: 'Curtir (+)',
        dislikeButton: 'Não Curtir (-)',
        skipButton: 'Pular',
        allRatedMessage: 'Você já avaliou todas as músicas do catálogo! Clique em "Resetar Gosto" para começar de novo.',
        tasteHeading: '3. Seu Vetor de Gosto ao Vivo',
        tasteDescription: 'Curtir soma as características da música; não curtir subtrai.',
        initialActionNote: 'Nenhuma avaliação ainda. Todos os valores começam em 0.',
        resetActionNote: 'Gosto resetado para 0 em todas as características.',
        recommendationsHeading: '4. Recomendações ao Vivo (Top 8 por Similaridade de Cosseno)',
        zeroTasteHint: 'Seu vetor de gosto está em 0 em todas as características, então todas as músicas têm pontuação 0.000. Curta ou não curta uma música para começar.',
        recommendationsHint: (name, remaining) => `Mostrando melhores combinações para ${name} entre ${remaining} músicas não avaliadas:`,
        userSummary: (name, ratedCount, totalCount) => `Usuário ativo: ${name} | Músicas avaliadas: ${ratedCount} / ${totalCount}`,
        scoreLabel: 'Pontuação',
        likedNote: (title) => `Curtiu "${title}" — suas características foram somadas ao seu vetor de gosto, e a similaridade de cosseno reordenou as músicas restantes.`,
        dislikedNote: (title) => `Não curtiu "${title}" — suas características foram subtraídas do seu vetor de gosto, e a similaridade de cosseno reordenou as músicas restantes.`,
        loadError: 'Não foi possível carregar data.json. Sirva esta pasta com um servidor web local (por exemplo: python3 -m http.server) em vez de abrir o arquivo diretamente.',
        features: {
            danceability: 'dançabilidade',
            energy: 'energia',
            valence: 'valência',
            acousticness: 'acústica',
            instrumentalness: 'instrumental',
            speechiness: 'fala',
            liveness: 'ao vivo',
            tempo: 'andamento',
            loudness: 'volume',
            mode: 'modo',
        },
    },
};
let currentLanguage = 'en';
let lastAction = {
    type: 'initial',
    title: '',
};
let hasLoadError = false;
let songs = [];
let user = null;
let ratedSongIds = [];
let currentSong = null;
function pickRandomSong() {
    const unratedSongs = songs.filter((song) => !ratedSongIds.includes(song.id));
    if (unratedSongs.length === 0) {
        currentSong = null;
        return;
    }
    const randomIndex = Math.floor(Math.random() * unratedSongs.length);
    currentSong = unratedSongs[randomIndex];
}
function renderSongFeatures() {
    if (!currentSong)
        return;
    const container = document.getElementById('current-song-features');
    container.innerHTML = '';
    for (const featureName of featureNames) {
        const value = currentSong.features[featureName];
        const percentage = Math.round(value * 100);
        const label = translations[currentLanguage].features[featureName];
        const row = document.createElement('div');
        row.className = 'feature-row';
        row.innerHTML = `
			<span>${label}</span>
			<div class="bar-track">
				<div class="bar-fill" style="width: ${percentage}%"></div>
			</div>
			<span class="feature-value">${value.toFixed(2)}</span>
		`;
        container.appendChild(row);
    }
}
function renderTasteVector() {
    if (!user)
        return;
    const container = document.getElementById('taste-features');
    container.innerHTML = '';
    const maxAbsoluteValue = Math.max(1, ...featureNames.map((featureName) => Math.abs(user.taste[featureName])));
    for (const featureName of featureNames) {
        const value = user.taste[featureName];
        const percentage = Math.round((Math.abs(value) / maxAbsoluteValue) * 100);
        const barClass = value > 0 ? 'positive' : value < 0 ? 'negative' : '';
        const label = translations[currentLanguage].features[featureName];
        const row = document.createElement('div');
        row.className = 'feature-row';
        row.innerHTML = `
			<span>${label}</span>
			<div class="bar-track">
				<div class="bar-fill ${barClass}" style="width: ${percentage}%"></div>
			</div>
			<span class="feature-value">${value.toFixed(2)}</span>
		`;
        container.appendChild(row);
    }
}
function renderRecommendations() {
    if (!user)
        return;
    const list = document.getElementById('recommendations-list');
    const hint = document.getElementById('recommendations-hint');
    const copy = translations[currentLanguage];
    list.innerHTML = '';
    const hasZeroTaste = featureNames.every((featureName) => user.taste[featureName] === 0);
    hint.textContent = hasZeroTaste
        ? copy.zeroTasteHint
        : copy.recommendationsHint(user.name, songs.length - ratedSongIds.length);
    const recommendations = recommend(songs, user, ratedSongIds, 8);
    recommendations.forEach(({ song, score }, index) => {
        const item = document.createElement('li');
        item.className = 'recommendation-item';
        item.innerHTML = `
			<div>
				<span class="recommendation-rank">#${index + 1}</span>
				<span>${song.title}</span>
				<span class="muted">(${song.genre})</span>
			</div>
			<span class="recommendation-score">${copy.scoreLabel}: ${score.toFixed(3)}</span>
		`;
        list.appendChild(item);
    });
}
function renderLastActionNote() {
    const copy = translations[currentLanguage];
    const noteElement = document.getElementById('last-action-note');
    if (lastAction.type === 'initial') {
        noteElement.textContent = copy.initialActionNote;
    }
    else if (lastAction.type === 'reset') {
        noteElement.textContent = copy.resetActionNote;
    }
    else if (lastAction.type === '+') {
        noteElement.textContent = copy.likedNote(lastAction.title);
    }
    else if (lastAction.type === '-') {
        noteElement.textContent = copy.dislikedNote(lastAction.title);
    }
}
function applyStaticTranslations() {
    const copy = translations[currentLanguage];
    document.documentElement.lang = currentLanguage === 'pt' ? 'pt-BR' : 'en';
    document.title = copy.pageTitle;
    document.getElementById('page-title').textContent = copy.pageTitle;
    document.getElementById('page-subtitle').textContent = copy.pageSubtitle;
    document.getElementById('profile-heading').textContent = copy.profileHeading;
    document.getElementById('name-input').placeholder =
        copy.namePlaceholder;
    document.getElementById('start-button').textContent = copy.startButton;
    document.getElementById('reset-button').textContent = copy.resetButton;
    document.getElementById('rate-heading').textContent = copy.rateHeading;
    document.getElementById('like-button').textContent = copy.likeButton;
    document.getElementById('dislike-button').textContent = copy.dislikeButton;
    document.getElementById('skip-button').textContent = copy.skipButton;
    document.getElementById('all-rated-message').textContent =
        copy.allRatedMessage;
    document.getElementById('taste-heading').textContent = copy.tasteHeading;
    document.getElementById('taste-description').textContent =
        copy.tasteDescription;
    document.getElementById('recommendations-heading').textContent =
        copy.recommendationsHeading;
    if (hasLoadError) {
        document.getElementById('load-error').textContent = copy.loadError;
    }
}
function renderAll() {
    applyStaticTranslations();
    if (!user)
        return;
    const copy = translations[currentLanguage];
    document.getElementById('user-summary').textContent = copy.userSummary(user.name, ratedSongIds.length, songs.length);
    const songContainer = document.getElementById('current-song-container');
    const allRatedMessage = document.getElementById('all-rated-message');
    if (currentSong) {
        songContainer.classList.remove('hidden');
        allRatedMessage.classList.add('hidden');
        document.getElementById('current-song-title').textContent =
            `${currentSong.title}`;
        renderSongFeatures();
    }
    else {
        songContainer.classList.add('hidden');
        allRatedMessage.classList.remove('hidden');
    }
    renderTasteVector();
    renderLastActionNote();
    renderRecommendations();
}
function setLanguage(language) {
    currentLanguage = language;
    const englishTab = document.getElementById('tab-english');
    const portugueseTab = document.getElementById('tab-portuguese');
    englishTab.classList.toggle('active', language === 'en');
    englishTab.setAttribute('aria-selected', String(language === 'en'));
    portugueseTab.classList.toggle('active', language === 'pt');
    portugueseTab.setAttribute('aria-selected', String(language === 'pt'));
    renderAll();
}
function handleRating(action) {
    if (!currentSong || !user)
        return;
    const ratedTitle = currentSong.title;
    rateSong(songs, user, currentSong.id, action, ratedSongIds);
    lastAction = { type: action, title: ratedTitle };
    pickRandomSong();
    renderAll();
}
function initializeUser(name) {
    if (!user) {
        user = {
            id: 1,
            name,
            taste: createEmptyTaste(),
        };
        ratedSongIds = [];
        lastAction = { type: 'initial', title: '' };
        pickRandomSong();
    }
    else {
        user.name = name;
    }
    document.getElementById('workspace').classList.remove('hidden');
    renderAll();
}
function resetSession() {
    if (!user)
        return;
    user.taste = createEmptyTaste();
    ratedSongIds = [];
    lastAction = { type: 'reset', title: '' };
    pickRandomSong();
    renderAll();
}
document
    .getElementById('tab-english')
    .addEventListener('click', () => setLanguage('en'));
document
    .getElementById('tab-portuguese')
    .addEventListener('click', () => setLanguage('pt'));
document.getElementById('user-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const nameInput = document.getElementById('name-input');
    const trimmedName = nameInput.value.trim();
    if (trimmedName) {
        initializeUser(trimmedName);
    }
});
document
    .getElementById('reset-button')
    .addEventListener('click', resetSession);
document
    .getElementById('like-button')
    .addEventListener('click', () => handleRating('+'));
document
    .getElementById('dislike-button')
    .addEventListener('click', () => handleRating('-'));
document.getElementById('skip-button').addEventListener('click', () => {
    pickRandomSong();
    renderAll();
});
async function loadCatalog() {
    try {
        const response = await fetch('./data.json');
        if (!response.ok)
            throw new Error(`HTTP ${response.status}`);
        songs = await response.json();
    }
    catch {
        hasLoadError = true;
        const errorBox = document.getElementById('load-error');
        errorBox.classList.remove('hidden');
        errorBox.textContent = translations[currentLanguage].loadError;
    }
}
loadCatalog();

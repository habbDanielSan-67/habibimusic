// --- BASE DE DATOS DE MÚSICA (Nube) ---
const songs = [
    { id: 1, title: "Habibi Vibes", artist: "Prazkhanal", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", cover: "https://picsum.photos/seed/habibi1/200" },
    { id: 2, title: "Desert Night", artist: "Chill Beats", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", cover: "https://picsum.photos/seed/habibi2/200" },
    { id: 3, title: "Golden Sands", artist: "Electronic World", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", cover: "https://picsum.photos/seed/habibi3/200" },
    { id: 4, title: "Habibi Trap", artist: "Dubai Mix", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", cover: "https://picsum.photos/seed/habibi4/200" },
    { id: 5, title: "Skyline", artist: "Unknown Artist", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3", cover: "https://picsum.photos/seed/habibi5/200" }
];

let isLoginMode = true;

// --- MANEJO DE AUTENTICACIÓN ---
function toggleAuth() {
    isLoginMode = !isLoginMode;
    document.getElementById('auth-title').innerText = isLoginMode ? "Iniciar Sesión" : "Crear cuenta Habibi";
    document.getElementById('auth-btn').innerText = isLoginMode ? "Entrar" : "Registrarse";
    document.getElementById('toggle-text').innerText = isLoginMode ? "¿No tienes cuenta? Regístrate" : "¿Ya tienes cuenta? Entra";
}

document.getElementById('auth-btn').addEventListener('click', () => {
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    if (!user || !pass) {
        alert("Por favor, rellena todos los campos");
        return;
    }

    if (isLoginMode) {
        const storedPass = localStorage.getItem(`habibi_user_${user}`);
        if (storedPass === pass) {
            login(user);
        } else {
            alert("Usuario o contraseña incorrectos");
        }
    } else {
        localStorage.setItem(`habibi_user_${user}`, pass);
        alert("¡Registro exitoso en Habibi Music! Ya puedes iniciar sesión.");
        toggleAuth();
    }
});

function login(username) {
    document.getElementById('auth-container').classList.add('hidden');
    document.getElementById('main-app').classList.remove('hidden');
    console.log(`Bienvenido a Habibi Music 2.0, ${username}`);
    renderSongs(songs);
}

function logout() {
    location.reload();
}

// --- BUSCADOR Y LISTA ---
function renderSongs(songsArray) {
    const container = document.getElementById('song-list');
    container.innerHTML = "";
    
    songsArray.forEach(song => {
        const card = document.createElement('div');
        card.className = 'song-card';
        card.innerHTML = `
            <img src="${song.cover}" alt="cover">
            <h3>${song.title}</h3>
            <p>${song.artist}</p>
        `;
        card.onclick = () => playSong(song);
        container.appendChild(card);
    });
}

document.getElementById('search-input').addEventListener('input', (e) => {
    const search = e.target.value.toLowerCase();
    const filtered = songs.filter(s => 
        s.title.toLowerCase().includes(search) || 
        s.artist.toLowerCase().includes(search)
    );
    renderSongs(filtered);
});

// --- REPRODUCTOR ---
const audio = document.getElementById('audio-player');
const playBtn = document.getElementById('play-btn');

function playSong(song) {
    audio.src = song.url;
    audio.play();
    document.getElementById('current-title').innerText = song.title;
    document.getElementById('current-artist').innerText = song.artist;
    document.getElementById('current-cover').src = song.cover;
    playBtn.innerHTML = '<i class="fas fa-pause-circle fa-3x"></i>';
}

playBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        playBtn.innerHTML = '<i class="fas fa-pause-circle fa-3x"></i>';
    } else {
        audio.pause();
        playBtn.innerHTML = '<i class="fas fa-play-circle fa-3x"></i>';
    }
});

document.getElementById('volume-slider').addEventListener('input', (e) => {
    audio.volume = e.target.value;
});
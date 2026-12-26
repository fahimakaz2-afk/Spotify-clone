
/* =====================================
   SPOTIFY 2021 CLONE
   Music Player Functionality
===================================== */


/* 1. PLAYLIST DATA */

const playlists = [
    {
        name: "Happy Hits!",
        songs: [
            { name: "Happy Song", artist: "Artist One", src: "songs/song1.mp3", cover: "cover-purple" },
            { name: "Good Vibes", artist: "Artist Two", src: "songs/song2.mp3", cover: "cover-orange" }
        ]
    },
    {
        name: "Chill Hits",
        songs: [
            { name: "Chill Evening", artist: "Artist Three", src: "songs/song3.mp3", cover: "cover-blue" },
            { name: "Peaceful Night", artist: "Artist Four", src: "songs/song4.mp3", cover: "cover-purple" }
        ]
    },
    {
        name: "Pop Mix",
        songs: [
            { name: "Pop Vibes", artist: "Artist Five", src: "songs/song5.mp3", cover: "cover-orange" }
        ]
    },
    {
        name: "Workout Mix",
        songs: [
            { name: "Energy Boost", artist: "Artist Six", src: "songs/song6.mp3", cover: "cover-green" }
        ]
    },
    {
        name: "Love Songs",
        songs: [
            { name: "Love Melody", artist: "Artist Seven", src: "songs/song1.mp3", cover: "cover-pink" }
        ]
    },
    {
        name: "Daily Mix",
        songs: [
            { name: "Daily Vibes", artist: "Artist Eight", src: "songs/song2.mp3", cover: "cover-yellow" }
        ]
    }
];


/* 2. SELECT HTML ELEMENTS */

const audio = new Audio();

const songName = document.getElementById("song-name");
const songArtist = document.getElementById("song-artist");
const playerCover = document.getElementById("player-cover");

const playPauseButton = document.getElementById("play-pause");
const previousButton = document.getElementById("previous");
const nextButton = document.getElementById("next");

const progress = document.getElementById("progress");
const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

const volume = document.getElementById("volume");

const shuffleButton = document.getElementById("shuffle");
const repeatButton = document.getElementById("repeat");
const likeButton = document.getElementById("like-song");

const searchInput = document.getElementById("search-input");


/* 3. PLAYER VARIABLES */

let currentPlaylist = 0;
let currentSong = 0;

let isShuffle = false;
let isRepeat = false;
let isLiked = false;

audio.volume = Number(volume.value);


/* 4. GET CURRENT SONG */

function getCurrentSong() {
    return playlists[currentPlaylist].songs[currentSong];
}


/* 5. LOAD SONG */

function loadSong() {

    const song = getCurrentSong();

    audio.src = song.src;
    audio.load();

    songName.textContent = song.name;
    songArtist.textContent = song.artist;

    playerCover.className = "player-cover " + song.cover;
    playerCover.textContent = "♫";

    progress.value = 0;

    currentTime.textContent = "0:00";
    duration.textContent = "0:00";

    isLiked = false;
    likeButton.textContent = "♡";
    likeButton.classList.remove("liked");

}


/* 6. PLAY SONG */

async function playSong() {

    try {

        await audio.play();

        playPauseButton.textContent = "Ⅱ";
        playPauseButton.title = "Pause";

    } catch (error) {

        console.error("Unable to play song:", error);

        playPauseButton.textContent = "▶";

    }

}


/* 7. PAUSE SONG */

function pauseSong() {

    audio.pause();

    playPauseButton.textContent = "▶";
    playPauseButton.title = "Play";

}


/* 8. PLAY / PAUSE */

playPauseButton.addEventListener("click", () => {

    if (audio.paused) {

        playSong();

    } else {

        pauseSong();

    }

});


/* 9. SELECT PLAYLIST */

function selectPlaylist(index) {

    currentPlaylist = index;
    currentSong = 0;

    loadSong();

    playSong();

}


/* 10. NEXT SONG */

function nextSong() {

    const songs = playlists[currentPlaylist].songs;

    if (isShuffle && songs.length > 1) {

        let randomIndex;

        do {

            randomIndex = Math.floor(Math.random() * songs.length);

        } while (randomIndex === currentSong);

        currentSong = randomIndex;

    } else {

        currentSong++;

        if (currentSong >= songs.length) {

            currentSong = 0;

        }

    }

    loadSong();

    playSong();

}


/* 11. PREVIOUS SONG */

function previousSong() {

    if (audio.currentTime > 3) {

        audio.currentTime = 0;

        return;

    }

    const songs = playlists[currentPlaylist].songs;

    currentSong--;

    if (currentSong < 0) {

        currentSong = songs.length - 1;

    }

    loadSong();

    playSong();

}


/* 12. NEXT AND PREVIOUS BUTTONS */

nextButton.addEventListener("click", nextSong);

previousButton.addEventListener("click", previousSong);


/* 13. PLAYLIST CARD CLICK */

document.querySelectorAll(".music-card, .quick-card")
    .forEach(card => {

        card.addEventListener("click", (event) => {

            // Ignore the click if it came from an inner control.
            if (event.target.closest("button.card-play, button.quick-play")) {
                // The inner play button should still play its card.
            }

            const index = Number(card.dataset.playlist);

            if (Number.isInteger(index) && playlists[index]) {

                selectPlaylist(index);

            }

        });

    });


/* 14. FORMAT TIME */

function formatTime(seconds) {

    if (!Number.isFinite(seconds)) {

        return "0:00";

    }

    const minutes = Math.floor(seconds / 60);

    const remainingSeconds = Math.floor(seconds % 60);

    return minutes + ":" +
        String(remainingSeconds).padStart(2, "0");

}


/* 15. UPDATE PROGRESS */

audio.addEventListener("timeupdate", () => {

    if (audio.duration) {

        const percentage =
            (audio.currentTime / audio.duration) * 100;

        progress.value = percentage;

        currentTime.textContent =
            formatTime(audio.currentTime);

    }

});


/* 16. SHOW SONG DURATION */

audio.addEventListener("loadedmetadata", () => {

    duration.textContent =
        formatTime(audio.duration);

});


/* 17. SEEK SONG */

progress.addEventListener("input", () => {

    if (audio.duration) {

        audio.currentTime =
            (progress.value / 100) * audio.duration;

    }

});


/* 18. VOLUME CONTROL */

volume.addEventListener("input", () => {

    audio.volume = Number(volume.value);

});


/* 19. SHUFFLE */

shuffleButton.addEventListener("click", () => {

    isShuffle = !isShuffle;

    shuffleButton.classList.toggle("active", isShuffle);

});


/* 20. REPEAT */

repeatButton.addEventListener("click", () => {

    isRepeat = !isRepeat;

    repeatButton.classList.toggle("active", isRepeat);

});


/* 21. AUTOMATIC NEXT SONG */

audio.addEventListener("ended", () => {

    if (isRepeat) {

        audio.currentTime = 0;

        playSong();

    } else {

        nextSong();

    }

});


/* 22. LIKE SONG */

likeButton.addEventListener("click", () => {

    isLiked = !isLiked;

    likeButton.textContent = isLiked ? "♥" : "♡";

    likeButton.classList.toggle("liked", isLiked);

});


/* 23. SEARCH PLAYLISTS */

searchInput.addEventListener("input", () => {

    const searchValue = searchInput.value.toLowerCase();

    document.querySelectorAll(".music-card").forEach(card => {

        const title = card.querySelector("h3").textContent.toLowerCase();

        const description = card.querySelector("p").textContent.toLowerCase();

        card.style.display =
            title.includes(searchValue) ||
            description.includes(searchValue)
                ? ""
                : "none";

    });

});


/* 24. SIDEBAR NAVIGATION */

document.querySelectorAll(".nav-link").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".nav-link").forEach(link => {

            link.classList.remove("active");

        });

        button.classList.add("active");

        const view = button.dataset.view;

        if (view === "home") {

            document.querySelector(".main-content").scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }

        if (view === "search") {

            searchInput.focus();

        }

        if (view === "library") {

            document.querySelector(".sidebar-playlists").scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


/* 25. CREATE PLAYLIST */

let playlistCount = 3;

document.getElementById("create-playlist")
    .addEventListener("click", () => {

        playlistCount++;

        const link = document.createElement("a");

        link.href = "#playlists";

        link.textContent = "My Playlist #" + playlistCount;

        document.querySelector(".sidebar-playlists").appendChild(link);

    });


/* 26. LIKED SONGS BUTTON */

document.getElementById("liked-button")
    .addEventListener("click", () => {

        if (isLiked) {

            alert("Current song is in your liked songs!");

        } else {

            alert("Like a song using the heart button first.");

        }

    });


/* 27. INITIALISE PLAYER */

loadSong();

console.log("Spotify Clone Loaded Successfully!");

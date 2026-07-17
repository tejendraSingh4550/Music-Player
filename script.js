const songs = [
    {
        name: "Song 1",
        path: "songs/song1.mp3",
        cover: "images/cover1.jpg"
    },
    {
        name: "Song 2",
        path: "songs/song2.mp3",
        cover: "images/cover2.jpg"
    },
    {
        name: "Song 3",
        path: "songs/song3.mp3",
        cover: "images/cover3.jpg"
    }
];

const audio = document.getElementById("audio");
const cover = document.getElementById("cover");
const title = document.getElementById("title");

const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const progress = document.getElementById("progress");

let currentSong = 0;
let isPlaying = false;

// Load Song
function loadSong(index) {
    title.textContent = songs[index].name;
    cover.src = songs[index].cover;
    audio.src = songs[index].path;
}

loadSong(currentSong);

// Play Song
function playSong() {
    audio.play();
    isPlaying = true;
    playBtn.innerHTML = "⏸";
}

// Pause Song
function pauseSong() {
    audio.pause();
    isPlaying = false;
    playBtn.innerHTML = "▶";
}

// Play / Pause
playBtn.addEventListener("click", () => {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

// Next Song
nextBtn.addEventListener("click", () => {
    currentSong++;

    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    loadSong(currentSong);
    playSong();
});

// Previous Song
prevBtn.addEventListener("click", () => {
    currentSong--;

    if (currentSong < 0) {
        currentSong = songs.length - 1;
    }

    loadSong(currentSong);
    playSong();
});

// Progress Bar Update
audio.addEventListener("timeupdate", () => {

    if (audio.duration) {
        progress.max = audio.duration;
        progress.value = audio.currentTime;
    }

});

// Seek
progress.addEventListener("input", () => {
    audio.currentTime = progress.value;
});

// Auto Next
audio.addEventListener("ended", () => {

    currentSong++;

    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    loadSong(currentSong);
    playSong();

});
// Mørk tilstand. Bruger de samme gemte værdier som resten af siden,
// så valget følger med, når man skifter side.

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}

function change() {
    var elem = document.getElementById("myButton1");
    if (elem.innerHTML == "🌙") elem.innerHTML = "☀️";
    else elem.innerHTML = "🌙";
}

let darkMode = localStorage.getItem("darkMode") == "true";
let buttonSwitchValue = localStorage.getItem("buttonSwitchValue") == "true";

if (darkMode) {
    toggleDarkMode();
}

if (buttonSwitchValue) {
    change();
}

const updateDarkMode = () => {
    darkMode = !darkMode;
    localStorage.setItem("darkMode", darkMode);
    toggleDarkMode();
};

const updateButtonText = () => {
    buttonSwitchValue = !buttonSwitchValue;
    localStorage.setItem("buttonSwitchValue", buttonSwitchValue);
    change();
};

// Videoen øverst kører selv, uden lyd. Et klik sætter den på pause eller i gang.
// På telefon åbner et tryk den i fuld skærm, for dér er den ellers for lille.
const video = document.getElementById("video");

if (video) {
    const afspil = () => video.play().catch(() => {});
    const skift = () => (video.paused ? afspil() : video.pause());

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        video.autoplay = false;
        video.pause();
    }

    video.addEventListener("click", () => {
        if (document.fullscreenElement) document.exitFullscreen();
        else if (innerWidth >= 600) skift();
        else if (video.requestFullscreen) { video.requestFullscreen().catch(skift); afspil(); }
        else if (video.webkitEnterFullscreen) { video.webkitEnterFullscreen(); afspil(); }
        else skift();
    });
    video.addEventListener("webkitendfullscreen", afspil);
    video.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            skift();
        }
    });
}

// Et link til et foldet afsnit (fx #windows) folder det ud
const foldUd = (hash) => {
    const el = hash.length > 1 && document.getElementById(hash.slice(1));
    if (el && el.tagName === "DETAILS") {
        el.open = true;
        el.scrollIntoView();
    }
};

document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener("click", () => setTimeout(() => foldUd(a.hash))));
foldUd(location.hash);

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

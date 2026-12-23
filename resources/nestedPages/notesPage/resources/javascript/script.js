
//luke solution
  function toggleDarkMode() {
  //general dark mode declaration
  var element = document.body;
  element.classList.toggle("dark-mode");
  //dark mode header declaration
  var test1 = document.getElementById("changeMe1");
  test1.classList.toggle("dark-mode");
  var test2 = document.getElementById("changeMe2");
  test2.classList.toggle("dark-mode");
  var test3 = document.getElementById("changeMe3");
  test3.classList.toggle("dark-mode");
  //dark mode header with underline declaration
  var test4 = document.getElementById("change4");
  test4.classList.toggle("dark-mode-header");
  //dark mode images declarations
}

let darkMode = localStorage.getItem("darkMode") == "true"; //returns stored value or null if not set

if(darkMode){
toggleDarkMode(); //I'm assuming your page starts in light mode, so a call to toggle should switch everything over!
}

//new wrapper function
const updateDarkMode = () => {
darkMode = !darkMode; //invert our variable
localStorage.setItem("darkMode", darkMode); //save it in local storage
toggleDarkMode(); //now update our styles!
}



//code fra test
function change() // no ';' here
{
    var elem = document.getElementById("myButton1");
    if (elem.innerHTML=="🌙") elem.innerHTML = "☀️";
    else elem.innerHTML = "🌙";
}

let buttonSwitchValue = localStorage.getItem("buttonSwitchValue") == "true";

if (buttonSwitchValue) {
  change();
}

const updateButtonText = () => {
  buttonSwitchValue = !buttonSwitchValue;
  localStorage.setItem("buttonSwitchValue", buttonSwitchValue);
  change();
}


// I JavaScript

// Vi henter ut HTML elementet via document.getElementById
const myButton = document.getElementById("myButton");

// En funksjon vi kan "kalle" på
function sayHello() {
  console.log("Hello");
  document.getElementById("textEn").innerText +=
    "Men jeg liker JavaScript så jeg vil aldri gi meg!";
}

function taVekk() {
  document.getElementById("textEn").innerText = "";
}

// Vi bruker addEventListener til å "lytte" etter hendelser i HTML dokumentet
myButton.addEventListener("click", sayHello);
myButtonTo.addEventListener("click", taVekk);

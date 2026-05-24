let new_game = document.getElementById("new_game");
let button = document.querySelectorAll(".btn");
let containor = document.getElementById("containor");
let restart = document.getElementById("Re-Start");
let heading = document.getElementById("h1");

let box1 = document.getElementsByClassName("box1");
let box2 = document.getElementsByClassName("box2");
let box3 = document.getElementsByClassName("box3");
let box4 = document.getElementsByClassName("box4");
let box5 = document.getElementsByClassName("box5");
let box6 = document.getElementsByClassName("box6");
let box7 = document.getElementsByClassName("box7");
let box8 = document.getElementsByClassName("box8");
let box9 = document.getElementsByClassName("box9");
let win = document.getElementById("win");

button = Array.from(button);
let value = true;

button.forEach((btn) => {
  function values(event) {
    if (value === true) {
      event.target.innerText = "X";
      value = false;
      event.target.disabled = true;
    } else {
      event.target.innerText = "O";
      value = true;
      event.target.disabled = true;
    }
  }
  btn.addEventListener("click", values);

  function win_condtion() {
    if (
      box1[0].innerText != "" &&
      box1[0].innerText == box2[0].innerText &&
      box2[0].innerText == box3[0].innerText
    ) {
      win.classList.remove("hidden");
      restart.classList.add("hidden");
      heading.classList.add("hidden");
      containor.classList.add("hidden"); 
    } else if (
      box4[0].innerText != "" &&
      box4[0].innerText == box5[0].innerText &&
      box5[0].innerText == box6[0].innerText
    ) {
      win.classList.remove("hidden");
      restart.classList.add("hidden");
      heading.classList.add("hidden");
      containor.classList.add('hidden');

    } else if (
      box7[0].innerText != "" &&
      box7[0].innerText == box8[0].innerText &&
      box8[0].innerText == box9[0].innerText
    ) {
      win.classList.remove("hidden");
      restart.classList.add("hidden");
      heading.classList.add("hidden");
     containor.classList.add('hidden');

    } else if (
      box4[0].innerText != "" &&
      box4[0].innerText == box5[0].innerText &&
      box5[0].innerText == box6[0].innerText
    ) {
      win.classList.remove("hidden");
      restart.classList.add("hidden");
      heading.classList.add("hidden");
     containor.classList.add('hidden');

    } else if (
      box1[0].innerText != "" &&
      box1[0].innerText == box5[0].innerText &&
      box5[0].innerText == box9[0].innerText
    ) {
      win.classList.remove("hidden");
      restart.classList.add("hidden");
      heading.classList.add("hidden");
      containor.classList.add('hidden');

    } else if (
      box3[0].innerText != "" &&
      box3[0].innerText == box5[0].innerText &&
      box5[0].innerText == box7[0].innerText
    ) {
      win.classList.remove("hidden");
      restart.classList.add("hidden");
      heading.classList.add("hidden");
      containor.classList.add('hidden');

    } else if (
      box2[0].innerText != "" &&
      box2[0].innerText == box5[0].innerText &&
      box5[0].innerText == box8[0].innerText
    ) {
      win.classList.remove("hidden");
      restart.classList.add("hidden");
      heading.classList.add("hidden");
     containor.classList.add('hidden');

    } else if (
      box3[0].innerText != "" &&
      box3[0].innerText == box6[0].innerText &&
      box6[0].innerText == box9[0].innerText
    ) {
      win.classList.remove("hidden");
      restart.classList.add("hidden");
      heading.classList.add("hidden");
     containor.classList.add('hidden');

    } else if (
      box1[0].innerText != "" &&
      box1[0].innerText == box4[0].innerText &&
      box4[0].innerText == box7[0].innerText
    ) {
      win.classList.remove("hidden");
      restart.classList.add("hidden");
      heading.classList.add("hidden");
     containor.classList.add('hidden');

    }
  }

  btn.addEventListener("click", win_condtion);
});
// new game btn
new_game.addEventListener("click", newgame);
function newgame() {
  button.forEach((btn) => {
    location.reload();
  });
}

restart.addEventListener("click", restartbtn);
function restartbtn() {
  button.forEach((btn) => {
    location.reload();
  });
}


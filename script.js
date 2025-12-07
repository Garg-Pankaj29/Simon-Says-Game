
let h2 = document.querySelector("h2");
let body = document.querySelector("body");

let gameSeq = [];
let userSeq = [];
let colors = ["yellow", "red", "purple", "green"];

let started = false;
let level = 0;

// Start game on keypress
document.addEventListener("keypress", function () {
    if (!started) {
        started = true;
        levelUp();
    }
});

function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(() => btn.classList.remove("flash"), 200);
}

function levelUp() {
    level++;
    userSeq = [];
    h2.innerText = `Level ${level}`;
    let randIdx = Math.floor(Math.random() * 4);
    let randColor = colors[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    btnFlash(randBtn);
}

function checkAns(idx) {
    if (gameSeq[idx] === userSeq[idx]) {
        if (userSeq.length === gameSeq.length) {
            setTimeout(levelUp, 500);
        }
    } else {
        // Add red flash animation
        body.classList.add("game-over");
        playGameOverSound();
        setTimeout(() => body.classList.remove("game-over"), 300);

        h2.innerHTML = `GAME OVER! Your score was <b>${level}</b> <br> Press any key to start again!`;
        reset();
    }
}

function btnPress() {
    let btn = this;
    btnFlash(btn);
    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for (let btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

function reset() {
    gameSeq = [];
    userSeq = [];
    level = 0;
    started = false;
}

// ===== OPTIONAL SOUND EFFECT =====
function playGameOverSound() {
    const audio = new Audio("https://actions.google.com/sounds/v1/cartoon/cartoon_boing.ogg");
    audio.play();
}

// ===== DAD JOKE FETCHING =====
const jokeContainer = document.querySelector("#facts");

if (jokeContainer) {
    jokeContainer.innerText = "Loading a funny dad joke...";
    fetch("https://icanhazdadjoke.com/", {
        headers: { "Accept": "application/json" }
    })
        .then(response => response.json())
        .then(data => {
            jokeContainer.innerText = data.joke || "Couldn't load a joke this time 😅";
        })
        .catch(err => {
            console.error(err);
            jokeContainer.innerText = "Oops! Failed to fetch a joke 😢";
        });
}

// Auto-refresh dad joke every 30 seconds
setInterval(() => {
    fetch("https://icanhazdadjoke.com/", {
        headers: { "Accept": "application/json" }
    })
        .then(response => response.json())
        .then(data => {
            jokeContainer.innerText = data.joke || "Couldn't load a joke this time 😅";
        });
}, 20000);

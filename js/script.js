


const numero = document.getElementById("numero");
const btn = document.getElementById("btn");
const btnJogo = document.getElementById("btnJogo");
const jogo = document.getElementById("jogo");
const emoji = ['😘', '😊', '😜', '😵', '😉'];
const jogos = ["Clash", "Mario", "Hay Day", "Valorant", "Ludo"];

numero.style.fontSize = "100px";

btn.addEventListener("click", ()=> {
    numero.textContent = emoji[Math.floor(Math.random()*5)];
    clearInterval(auto);
});

const auto = setInterval(() => {
    numero.textContent = emoji[Math.floor(Math.random()*5)];
}, 1000);

btnJogo.addEventListener("click", ()=> {
    jogo.textContent = jogos[2];
})

const player = document.querySelector('.player');
const arrow = document.querySelector('.arrow');
const scoreDisplay = document.getElementById('score');

let playerY = 180;
let score = 0;
let arrowX = 700; 
let arrowY = Math.floor(Math.random() * 350);  
let gameRunning = true;


setInterval(() => {
  if (!gameRunning) return;

  arrowX -= 25;
  arrow.style.left = arrowX + "px";
  arrow.style.top = arrowY + "px";
  const a=arrow.getBoundingClientRect();
  console.log(a);

  const p=player.getBoundingClientRect();
  console.log(p);
  if(p.left<a.right && p.right>a.left&&a.top<p.bottom&&a.bottom>p.top){
    console.log("Game over");
    alert("Game over");
  }
  
  if (arrowX < -100) {
    arrowX = 700; 
    arrowY = Math.floor(Math.random() * 350); 
    score++;
    scoreDisplay.textContent = "Score: " + score;
  }
}, 200);

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp") {
    playerY -= 25;
    if (playerY < 0) playerY = 0;
  }
  if (e.key === "ArrowDown") {
    playerY += 25;
    if (playerY > 350) playerY = 350;
  }

  player.style.top = playerY + "px";
});
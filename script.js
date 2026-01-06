// ----- MATRIX RAIN EFFECT WITH COLORS -----
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters = '0123456789';
const fontSize = 20;
const columns = canvas.width / fontSize;
const drops = [];
const colors = ['#00ff00','#ff00ff','#00ffff','#ffff00','#ff4d4d'];

for (let x = 0; x < columns; x++) {
  drops[x] = Math.random() * canvas.height;
}

function drawMatrix() {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.font = fontSize + 'px monospace';

  for (let i = 0; i < drops.length; i++) {
    const text = letters.charAt(Math.floor(Math.random() * letters.length));
    ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);

    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }

    drops[i]++;
  }
}

let matrixInterval = setInterval(drawMatrix, 50);

// ----- SHOW TEXT WORD BY WORD -----
const words = ["كل عام", "أنتِ", "بخير Tuka"];
const textElement = document.getElementById("text");
let index = 0;

function showWords() {
  if (index < words.length) {
    textElement.innerHTML += words[index] + " ";
    index++;
    setTimeout(showWords, 800);
  } else {
    clearInterval(matrixInterval);
  }
}

setTimeout(showWords, 2000);

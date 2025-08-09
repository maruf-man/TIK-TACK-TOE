// let boxes = document.querySelectorAll('.box');
// let resetBtn = document.querySelector('#reset');
// let newGameBtn = document.querySelector('#new-btn');
// let msgContainer = document.querySelector('.msg-container');
// let msg = document.querySelector('#msg');
// let turno = true;

// const winPattern = [
//     [0,1,2],
//     [0,3,6],
//     [0,4,8],
//     [1,4,7],
//     [2,5,8],
//     [2,4,6],
//     [3,4,5],
//     [6,7,8],
// ];

// const resetGame = () => {
//     turno = true;
//     enableBoxes();
//     msgContainer.classList.add('hide');
// };

// boxes.forEach((box) => {
//     box.addEventListener('click', () => {
//         if (turno) {
//             box.innerText = 'o';
//             turno = false;
//         } else {
//             box.innerText = 'x';
//             turno = true;
//         }
//         box.disabled = true;
//         checkWinner();
//     });
// });

// const disableBoxes = () => {
//     for (let box of boxes) {
//         box.disabled = true;
//     }
// };

// const enableBoxes = () => {
//     for (let box of boxes) {
//         box.disabled = false;
//         box.innerText = '';
//     }
// };

// const showWinner = (winner) => {
//     msg.innerText = `Congratulations, Winner is ${winner}`;
//     msgContainer.classList.remove('hide');
//     disableBoxes();
// };

// const checkWinner = () => {
//     for (let pattern of winPattern) {
//         let pos1Val = boxes[pattern[0]].innerText;
//         let pos2Val = boxes[pattern[1]].innerText;
//         let pos3Val = boxes[pattern[2]].innerText;

//         if (pos1Val !== '' && pos2Val !== '' && pos3Val !== '') {
//             if (pos1Val === pos2Val && pos2Val === pos3Val) {
//                 showWinner(pos1Val);
//             }
//         }
//     }
// };

// newGameBtn.addEventListener('click', resetGame);
// resetBtn.addEventListener('click', resetGame);


const boxes = document.querySelectorAll('.box');
const resetBtn = document.getElementById('reset');
const newGameBtn = document.getElementById('new-btn');
const msgContainer = document.querySelector('.msg-container');
const msg = document.getElementById('msg');
const mainGame = document.querySelector('.main-game');
const winSound = document.getElementById('win-sound');

let isTurnO = true, gameOver = false;

const winPatterns = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

function resetGame() {
  isTurnO = true;
  gameOver = false;
  boxes.forEach(box => {
    box.disabled = false;
    box.textContent = '';
  });
}

function newGame() {
  resetGame();
  msgContainer.classList.add('hide');
  mainGame.style.display = 'block';
  document.body.style.backgroundColor = '#548687';
}

function checkWinner() {
  for (const p of winPatterns) {
    const [a,b,c] = p.map(i => boxes[i].textContent);
    if (a && a === b && b === c) return showEnd(a);
  }
  if ([...boxes].every(b => b.textContent !== '') && !gameOver) showEnd();
}

function showEnd(winner) {
  gameOver = true;
  msg.textContent = winner ? `🎉 Congratulations! Winner is ${winner}` : "It's a Draw!";
  msgContainer.classList.remove('hide');
  mainGame.style.display = 'none';
  document.body.style.backgroundColor = '#548687';
  winSound.currentTime = 0;
  winSound.play();
}

boxes.forEach(box => box.addEventListener('click', () => {
  if (gameOver || box.textContent) return;
  box.textContent = isTurnO ? 'O' : 'X';
  box.disabled = true;
  isTurnO = !isTurnO;
  checkWinner();
}));

resetBtn.addEventListener('click', resetGame);
newGameBtn.addEventListener('click', newGame);

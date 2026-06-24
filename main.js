
const playerScoreDisplay = document.getElementById('player-score');
const pcScoreDisplay = document.getElementById('pc-score');
const playerMoveDisplay = document.getElementById('player-move');
const pcMoveDisplay = document.getElementById('pc-move');
const resultDisplay = document.getElementById('result');

let playerCount = 0;
let pcCount = 0;

const choices = ['rock', 'scissors', 'paper'];

const emojis = {
    rock: '✊ Камень',
    scissors: '✌️ Ножницы',
    paper: '✋ Бумага'
};

const buttons = document.querySelectorAll('.buttons button');

buttons.forEach(button => {
    button.addEventListener('click', playRound);
});

function playRound(event) {
    const clickedButton = event.target;
    
const playerChoice = clickedButton.closest('button').dataset.choice;

    const pcChoice = getPcChoice();

    playerMoveDisplay.textContent = clickedButton.textContent;
    pcMoveDisplay.textContent = emojis[pcChoice];

    checkResult(playerChoice, pcChoice);
}

function getPcChoice() {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

function checkResult(player, pc) {
    if (player === pc) {
        resultDisplay.textContent = "Результат: Ничья!";
        return;
    }

    if (
        (player === 'rock' && pc === 'scissors') ||
        (player === 'scissors' && pc === 'paper') ||
        (player === 'paper' && pc === 'rock')
    ) {
        playerCount++;
        playerScoreDisplay.textContent = playerCount;
        resultDisplay.textContent = "Результат: Вы выиграли раунд";
    } 
    else {
        pcCount++;
        pcScoreDisplay.textContent = pcCount;
        resultDisplay.textContent = "Результат: ПК выиграл раунд";
    }
}
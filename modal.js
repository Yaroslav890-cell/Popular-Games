                                    //    Menu modal
const modal = document.getElementById("modal");
const openBtn = document.getElementById("openModal");

openBtn.addEventListener("click", () => {
    modal.classList.add("active");
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("active");
        setTimeout(() => {
        }, 300)
    }
});
                                    // welcome modal
const welcome = document.getElementById("welcome")
const closeWelcome = document.getElementById("close-welcome-btn")

window.addEventListener("load" , () =>
{
welcome.classList.add("active");
} )

closeWelcome.addEventListener("click" , () => {
    welcome.classList.remove("active");
})
const welcomeInput = document.getElementById("welcomeInput")
const saveBtn = document.getElementById("saveNameBtn")
const userName = document.getElementById("username")

saveBtn.addEventListener("click" , () => {
    userName.textContent = "Вітаємо, " + welcomeInput.value + "!";

    welcome.classList.remove("active");
})












const yearInput = document.getElementById("yearInput");
const yearBtn = document.getElementById("yearBtn");
const yearResult = document.getElementById("yearResult");

yearBtn.addEventListener("click", () => {
    const year = Number(yearInput.value);

    if (!year) {
        yearResult.textContent = "Введіть рік!";
        return;
    }

    if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) {
        yearResult.textContent = "Ви народилися у високосний рік!";
        yearResult.style.color = "#039900";
    } else {
        yearResult.textContent = "Ви народилися не у високосний рік!";
  yearResult.style.color = "#990000";
    }
});




























const numberInput = document.getElementById("numberInput");
const numberBtn = document.getElementById("numberBtn");
const numberResult = document.getElementById("numberResult");



numberBtn.addEventListener("click", () => {
    const secretNumber = Math.floor(Math.random() * 10) + 1;
    const userNumber = Number(numberInput.value);

    if (userNumber === secretNumber) {
        numberResult.textContent = `Вітаю! Ви вгадали число! ${secretNumber}`;
        numberResult.style.color = "#039900";
    } else {
        numberResult.textContent = `Ви програли, комп'ютер загадав ${secretNumber}`;
        numberResult.style.color = "#990000";
    }
});











const rock = document.getElementById("rock");
const scissors = document.getElementById("scissors");
const paper = document.getElementById("paper");

const computerBtn = document.getElementById("computerBtn");
const gameResult = document.getElementById("gameResult");

const playerScore = document.getElementById("playerScore");
const computerScore = document.getElementById("computerScore");

let playerPoints = 0;
let computerPoints = 0;

let computerChoice = "";
let result = "";

function play(playerChoice) {

    const choices = ["Камінь", "Ножиці", "Папір"];

    computerChoice = choices[Math.floor(Math.random() * 3)];

    if (playerChoice === computerChoice) {
        result = "Нічия!";
    }
    else if (
        (playerChoice === "Камінь" && computerChoice === "Ножиці") ||
        (playerChoice === "Ножиці" && computerChoice === "Папір") ||
        (playerChoice === "Папір" && computerChoice === "Камінь")
    ) {
        playerPoints++;
        result = "Ви виграли раунд!";
    }
    else {
        computerPoints++;
        result = "Ви програли раунд!";
    }

    // Поки що нічого не показуємо
    gameResult.textContent = "";
    computerBtn.textContent = "Варіант комп'ютера";
}

rock.addEventListener("click", () => {
    play("Камінь");
});

scissors.addEventListener("click", () => {
    play("Ножиці");
});

paper.addEventListener("click", () => {
    play("Папір");
});

computerBtn.addEventListener("click", () => {

    computerBtn.textContent = "Варіант комп'ютера: " + computerChoice;

    gameResult.textContent = result;

    if (result === "Ви виграли раунд!") {
        gameResult.style.color = "#039900";
    }
    else if (result === "Ви програли раунд!") {
        gameResult.style.color = "#990000";
    }
    else {
        gameResult.style.color = "black";
    }

    playerScore.textContent = "Ви - " + playerPoints;
    computerScore.textContent = "Комп'ютер - " + computerPoints;
});










const firstNumber = document.getElementById("firstNumber");
const secondNumber = document.getElementById("secondNumber");

const plus = document.getElementById("plus");
const minus = document.getElementById("minus");
const multiply = document.getElementById("multiply");
const divide = document.getElementById("divide");
const equals = document.getElementById("equals");

const calcResult = document.getElementById("calcResult");

let operation = "";

plus.addEventListener("click", () => {
    operation = "+";
});

minus.addEventListener("click", () => {
    operation = "-";
});

multiply.addEventListener("click", () => {
    operation = "*";
});

divide.addEventListener("click", () => {
    operation = "/";
});

equals.addEventListener("click", () => {

    const number1 = Number(firstNumber.value);
    const number2 = Number(secondNumber.value);

    if (operation === "+") {
        calcResult.textContent = number1 + number2;
    }

    if (operation === "-") {
        calcResult.textContent = number1 - number2;
    }

    if (operation === "*") {
        calcResult.textContent = number1 * number2;
    }

    if (operation === "/") {

        if (number2 === 0) {
            calcResult.textContent = "На нуль ділити не можна!";
            return;
        }

        calcResult.textContent = number1 / number2;
    }
});










const timeInput = document.getElementById("timeInput");
const timeBtn = document.getElementById("timeBtn");
const timeResult = document.getElementById("timeResult");

timeBtn.addEventListener("click", () => {

    let minutes = Number(timeInput.value);

    const days = Math.floor(minutes / 1440);
    minutes = minutes % 1440;

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    const formattedHours = String(hours).padStart(2, "0");
    const formattedMinutes = String(remainingMinutes).padStart(2, "0");

    timeResult.textContent =
       ` ${days} дн. ${formattedHours}:${formattedMinutes}:00`;
});











const footballBox = document.getElementById("footballBox");
const ball = document.getElementById("ball");

footballBox.addEventListener("click", (event) => {
    const rect = footballBox.getBoundingClientRect();

    let x = event.clientX - rect.left - 25;
    let y = event.clientY - rect.top - 25;

    x = Math.max(0, Math.min(x, 670));
    y = Math.max(0, Math.min(y, 170));

    ball.style.left = x + "px";
    ball.style.top = y + "px";
});










const number1 = document.getElementById("number1");
const number2 = document.getElementById("number2");
const number3 = document.getElementById("number3");

const biggestResult = document.getElementById("biggestResult");

function findBiggest() {
    const num1 = Number(number1.value);
    const num2 = Number(number2.value);
    const num3 = Number(number3.value);

    const biggest = Math.max(num1, num2, num3);

    biggestResult.textContent = "Найбільше число яке ви ввели - " + biggest;
}

number1.addEventListener("input", findBiggest);
number2.addEventListener("input", findBiggest);
number3.addEventListener("input", findBiggest);
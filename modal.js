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

























const slides = document.querySelectorAll("#slides .slide");
const dotsContainer = document.getElementById("dots");
const prev = document.getElementById("prev");
const next = document.getElementById("next");

let currentSlide = 0;
let timer;

function showSlide(index) {
    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    const dots = document.querySelectorAll(".dot");

    dots.forEach(dot => {
        dot.classList.remove("active");
    });

    currentSlide = index;

    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
}
slides.forEach((slide, index) => {
    const dot = document.createElement("button");

    dot.classList.add("dot");

    dot.addEventListener("click", () => {
        showSlide(index);
        restartTimer();
    });

    dotsContainer.appendChild(dot);
});

next.addEventListener("click", () => {
    let index = currentSlide + 1;

    if (index >= slides.length) {
        index = 0;
    }

    showSlide(index);
    restartTimer();
});

prev.addEventListener("click", () => {
    let index = currentSlide - 1;

    if (index < 0) {
        index = slides.length - 1;
    }

    showSlide(index);
    restartTimer();
});

function startTimer() {
    timer = setInterval(() => {
        let index = currentSlide + 1;

        if (index >= slides.length) {
            index = 0;
        }

        showSlide(index);
    }, 5000);
}

function restartTimer() {
    clearInterval(timer);
    startTimer();
}

showSlide(0);
startTimer();































const scientists = [ 
    { 
        name: "Albert", 
        surname: "Einstein", 
        born: 1879, 
        dead: 1955, 
        id: 1 
    }, 
    { 
        name: "Isaac", 
        surname: "Newton", 
        born: 1643, 
        dead: 1727, 
        id: 2 
    }, 
    { 
        name: "Galileo", 
        surname: "Galilei", 
        born: 1564, 
        dead: 1642, 
        id: 3 
    }, 
    { 
        name: "Marie", 
        surname: "Curie", 
        born: 1867, 
        dead: 1934, 
        id: 4 
    }, 
    { 
        name: "Johannes", 
        surname: "Kepler", 
        born: 1571, 
        dead: 1630, 
        id: 5 
    }, 
    { 
        name: "Nicolaus", 
        surname: "Copernicus", 
        born: 1473, 
        dead: 1543, 
        id: 6 
    }, 
    { 
        name: "Max", 
        surname: "Planck", 
        born: 1858, 
        dead: 1947, 
        id: 7 
    }, 
    { 
        name: "Katherine", 
        surname: "Blodgett", 
        born: 1898, 
        dead: 1979, 
        id: 8 
    }, 
    { 
        name: "Ada", 
        surname: "Lovelace", 
        born: 1815, 
        dead: 1852, 
        id: 9 
    }, 
    { 
        name: "Sarah E.", 
        surname: "Goode", 
        born: 1855, 
        dead: 1905, 
        id: 10 
    }, 
    { 
        name: "Lise", 
        surname: "Meitner", 
        born: 1878, 
        dead: 1968, 
        id: 11 
    }, 
    { 
        name: "Hanna", 
        surname: "Hammarström", 
        born: 1829, 
        dead: 1909, 
        id: 12 
    } 
];

const scientistBtn = document.querySelector("#scientists-btn")
const scientistWindw = document.querySelector("#scientists-window")






















const windows = document.querySelectorAll(".scientists-window");
const buttons = document.querySelectorAll(".scientists-btn");

windows.forEach(window => {
    window.querySelector(".scientists-img").style.display = "none";
    window.querySelector(".scientists-btn-2").style.display = "none";
});

function showScientists(indexes) {
  
    windows.forEach(window => {
        window.querySelector(".scientists-img").style.display = "none";
        window.querySelector(".scientists-btn-2").style.display = "none";
    });

    indexes.forEach(index => {
        windows[index].querySelector(".scientists-img").style.display = "block";
        windows[index].querySelector(".scientists-btn-2").style.display = "block";
    });
}


buttons[0].addEventListener("click", () => {
    showScientists([0, 3, 6, 7, 8, 9, 10, 11]);
});


buttons[1].addEventListener("click", () => {
    showScientists([0]);
});


buttons[2].addEventListener("click", () => {
    showScientists([8, 0, 2, 11, 1, 4, 7, 10, 3, 6, 5, 9]);
});


buttons[3].addEventListener("click", () => {
    showScientists([3, 5]);
});


buttons[4].addEventListener("click", () => {
    showScientists([8, 9, 4, 3, 5, 0, 2, 11, 7, 1, 6, 10]);
});



buttons[5].addEventListener("click", () => {
    showScientists([1, 2, 3, 4, 5, 6, 7, 9, 10, 11]);
});



buttons[6].addEventListener("click", () => {
    showScientists([7]);
});



buttons[7].addEventListener("click", () => {
    showScientists([10, 8]);
});


buttons[8].addEventListener("click", () => {
    showScientists([]);
});











const emailInput = document.getElementById("emailInput");
const subscribeButton = document.getElementById("subscribeBtn");

subscribeButton.addEventListener("click", () => {

    if (emailInput.value.trim() === "") {
        alert("Введіть email!");
        return;
    }

    if (!emailInput.value.includes("@")) {
        alert("Email має містити @!");
        return;
    }

const subModal = document.getElementById("subscribe");
const subClose = document.getElementById("closeSubscribeBtn");
const subButton = document.getElementById("subscribeBtn");

subButton.addEventListener("click", () => {
    subModal.style.display = "flex";
});

subClose.addEventListener("click", () => {
    subModal.style.display = "none";
});



});






const numb = document.getElementById("num-content");

const game = document.getElementById("game-content");

const learn = document.getElementById("learn-content");


const allSections = document.querySelectorAll("section");

// Числовий
numb.addEventListener("click", () => {

    // Ховаємо всі секції
    allSections.forEach(section => {
        section.classList.add("hidden");
    });

    // Показуємо числові
    document.querySelector(".born-year").classList.remove("hidden");
    document.querySelector(".number").classList.remove("hidden");
    document.querySelector(".calc").classList.remove("hidden");
    document.querySelector(".time-calc").classList.remove("hidden");
    document.querySelector(".bigs-numb").classList.remove("hidden");
});


// Ігровий
game.addEventListener("click", () => {

    // Ховаємо всі секції
    allSections.forEach(section => {
        section.classList.add("hidden");
    });

    // Показуємо ігрові
    document.querySelector(".rps").classList.remove("hidden");
    document.querySelector(".dino").classList.remove("hidden");
    document.querySelector(".football").classList.remove("hidden");
});


// Ознайомчий
learn.addEventListener("click", () => {

    // Ховаємо всі секції
    allSections.forEach(section => {
        section.classList.add("hidden");
    });

    // Показуємо ознайомчі
    document.querySelector(".wotw").classList.remove("hidden");
    document.querySelector(".scientists-section").classList.remove("hidden");
});











const themeSwitchYarik = document.getElementById("themeSwitch");

themeSwitchYarik.addEventListener("change", () => {
    document.body.classList.toggle(
        "dark-theme",
        themeSwitchYarik.checked
    );
});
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
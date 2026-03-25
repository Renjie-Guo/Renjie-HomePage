const button = document.getElementById("welcome-btn");
const text = document.getElementById("welcome-text");

button.addEventListener("click", function () {
    text.textContent = "欢迎来到我的个人主页！";
});
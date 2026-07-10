const button = document.getElementById("contactBtn");
const intro = document.getElementById("intro");

button.addEventListener("click", function(event){

    event.preventDefault();

    intro.innerHTML = `
    生年月日：2007/12/5<br>
    趣味：料理<br>
    好きな言語：C・JavaScript<br>
    夢：海外でも働けるSE
    `;

    button.textContent = "Thank You!";
});
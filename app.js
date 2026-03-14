let count = 0;

const timer = setInterval(() => {
    count++;
    console.log(`Повідомлення №${count}`);

    if (count === 5) {
        clearInterval(timer);
        console.log(`Інтервал зупинено`);
    }
}, 1000);


////////////////////////////////////



const box = document.querySelector(".box");
let position = 0;

setInterval(() => {
    position += 5;
    box.style.left = position + "px";
}, 100);





//////////////////////////////////////////





let score = 0;
let time = 10;

const btn = document.querySelector("#btn");
const scoreText = document.querySelector("#score");

btn.addEventListener("click", () => {
    score++;
    scoreText.textContent = score;
});

const game = setInterval(() => {
    time--;
    console.log(`Час: ${time}`);

    if (time === 0) {
        clearInterval(game);
        alert(`Гра закінчилась! Очки: ${score}`);
    }
}, 1000);



///////////////////////////////////////





const btnRef = document.querySelector("#start");

btnRef.addEventListener("click", () => {
    const seconds = document.querySelector("#seconds").value;

    setTimeout(() => {
        alert(`Повідомлення`);
    }, seconds * 1000);
});











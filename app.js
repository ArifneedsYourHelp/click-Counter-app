const textCount = document.getElementById("count");
const clickButton = document.getElementById("clickBtn");
const resetButton = document.getElementById("resetBtn");
let count = 0;

const emojis = ["🎉", "😂", "🚀", "🔥", "🍕", "🌟"];

const colors = ["#FF5733", "#33FF57", "#3357FF", "#F333FF", "#33FFF5"];

clickButton.addEventListener("click", function () {
  count++;

    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];

    textCount.style.backgroundColor = randomColor;
    clickButton.innerText = `Click me! ${randomEmoji}`;

  textCount.innerText = `Clicks: ${count}`;

});

resetButton.addEventListener("click", function () {
    count = 0;
    textCount.innerText = `Clicks: ${count}`;
    textCount.style.backgroundColor = "#ffffffff";
    clickButton.innerText = "Click me!";
});
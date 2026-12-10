let number = document.getElementById("number");
let result = document.getElementById("result");

number.addEventListener("input", function () {
	result.value = number.value;
});

let canvas = document.getElementById("myCanvas");
let ctx = canvas.getContext("2d");

ctx.fillStyle = "blue";
ctx.fillRect(20, 20, 360, 110);

ctx.fillStyle = "white";
ctx.font = "20px Arial";
ctx.fillText("Welcome to HTML5", 100, 80);

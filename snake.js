let game;
let direction = "RIGHT";

function setDir(dir) {
    if (
        (dir === "UP" && direction !== "DOWN") ||
        (dir === "DOWN" && direction !== "UP") ||
        (dir === "LEFT" && direction !== "RIGHT") ||
        (dir === "RIGHT" && direction !== "LEFT")
    ) direction = dir;
}

function startSnake() {
    clearInterval(game);

    const canvas = document.getElementById("gameCanvas");
    const ctx = canvas.getContext("2d");

    const box = 20;
    const size = 400;

    const speed = +document.getElementById("speed").value;
    const foodAmount = +document.getElementById("foodCount").value;

    let snake = [{ x: 9 * box, y: 9 * box }];
    direction = "RIGHT";
    let score = 0;

    function rand() {
        return Math.floor(Math.random() * (size / box)) * box;
    }

    function newFood() {
        let f;
        do {
            f = { x: rand(), y: rand() };
        } while (snake.some(s => s.x === f.x && s.y === f.y));
        return f;
    }

    let foods = Array.from({ length: foodAmount }, newFood);

    document.onkeydown = e => {
        if (e.key === "ArrowUp") setDir("UP");
        if (e.key === "ArrowDown") setDir("DOWN");
        if (e.key === "ArrowLeft") setDir("LEFT");
        if (e.key === "ArrowRight") setDir("RIGHT");
    };

    function draw() {
        ctx.fillStyle = "#000";
        ctx.fillRect(0, 0, size, size);

        snake.forEach((s, i) => {
            ctx.fillStyle = i === 0 ? "lime" : "green";
            ctx.fillRect(s.x, s.y, box, box);
        });

        ctx.fillStyle = "red";
        foods.forEach(f => ctx.fillRect(f.x, f.y, box, box));

        let head = { ...snake[0] };
        if (direction === "LEFT") head.x -= box;
        if (direction === "RIGHT") head.x += box;
        if (direction === "UP") head.y -= box;
        if (direction === "DOWN") head.y += box;

        let eat = foods.findIndex(f => f.x === head.x && f.y === head.y);
        if (eat !== -1) {
            score++;
            foods[eat] = newFood();
        } else {
            snake.pop();
        }

        if (
            head.x < 0 || head.y < 0 ||
            head.x >= size || head.y >= size ||
            snake.some(s => s.x === head.x && s.y === head.y)
        ) {
            clearInterval(game);
            alert("Игра окончена! Счёт: " + score);
            return;
        }

        snake.unshift(head);

        ctx.fillStyle = "white";
        ctx.font = "18px Arial";
        ctx.fillText("Счёт: " + score, 10, 20);
    }

    game = setInterval(draw, speed);
}

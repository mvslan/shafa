// 获取 canvas 元素和上下文
const canvas = document.getElementById('gameCanvas')
const ctx = canvas.getContext('2d')

// 设置游戏区域的大小
const gridSize = 20 // 每格大小为 20px
const canvasSize = 400 // canvas 大小为 400x400 px

// 贪吃蛇初始参数
let snake = [
    { x: 160, y: 160 },
    { x: 140, y: 160 },
    { x: 120, y: 160 },
]
let direction = 'RIGHT'
let food = { x: 80, y: 80 }
let score = 0

// 游戏状态
let gameInterval

// 画出蛇
function drawSnake() {
    ctx.fillStyle = 'green'
    snake.forEach((segment) => {
        ctx.fillRect(segment.x, segment.y, gridSize, gridSize)
    })
}

// 画出食物
function drawFood() {
    ctx.fillStyle = 'red'
    ctx.fillRect(food.x, food.y, gridSize, gridSize)
}

// 更新蛇的位置
function updateSnake() {
    const head = { ...snake[0] }

    if (direction === 'RIGHT') head.x += gridSize
    if (direction === 'LEFT') head.x -= gridSize
    if (direction === 'UP') head.y -= gridSize
    if (direction === 'DOWN') head.y += gridSize

    snake.unshift(head)
    if (head.x === food.x && head.y === food.y) {
        score += 10
        generateFood()
    } else {
        snake.pop()
    }
}

// 生成新的食物
function generateFood() {
    food.x = Math.floor(Math.random() * (canvasSize / gridSize)) * gridSize
    food.y = Math.floor(Math.random() * (canvasSize / gridSize)) * gridSize
}

// 检查是否撞墙或撞到自己
function checkCollision() {
    const head = snake[0]

    // 撞墙
    if (head.x < 0 || head.x >= canvasSize || head.y < 0 || head.y >= canvasSize) {
        return true
    }

    // 撞到自己
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            return true
        }
    }

    return false
}

// 更新游戏画面
function updateGame() {
    if (checkCollision()) {
        clearInterval(gameInterval)
        alert('游戏结束！得分：' + score)
        resetGame()
        return
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    updateSnake()
    drawSnake()
    drawFood()
}

// 处理键盘按键
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' && direction !== 'DOWN') {
        direction = 'UP'
    } else if (e.key === 'ArrowDown' && direction !== 'UP') {
        direction = 'DOWN'
    } else if (e.key === 'ArrowLeft' && direction !== 'RIGHT') {
        direction = 'LEFT'
    } else if (e.key === 'ArrowRight' && direction !== 'LEFT') {
        direction = 'RIGHT'
    }
})

// 重置游戏
function resetGame() {
    snake = [
        { x: 160, y: 160 },
        { x: 140, y: 160 },
        { x: 120, y: 160 },
    ]
    direction = 'RIGHT'
    score = 0
    generateFood()
    gameInterval = setInterval(updateGame, 100)
}

// 开始游戏
function startGame() {
    generateFood()
    gameInterval = setInterval(updateGame, 100)
}

startGame()

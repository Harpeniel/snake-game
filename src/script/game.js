import {generateFood, generateRandomPosDifferentThanSnakePos, generateSnake, showGameOverBox, togglePauseAlert, updateHighScore} from './function.js'

const replayBtn = document.querySelector('#replay-btn')
const scoreElt = document.querySelector('#score')
const highScoreElt = document.querySelector('#high-score')
const quitBtn = document.querySelector('#quit-btn')

// Control buttons 
const controlButtons = document.querySelectorAll('.controls div,#pause-btn')
controlButtons.forEach(btn => btn.addEventListener('click', () => {
    console.log(btn.dataset.key)
    changeDirection({key: btn.dataset.key})
}))

let timer
const currentLevel = sessionStorage.getItem('currentLevel')
let onPause = false
let score = 0
let highScore = JSON.parse(localStorage.getItem('high-score')) || {
    easy: 0,
    medium: 0,
    difficult: 0
}
let highScoreOnCurrentLevel
if (currentLevel === '1000') {
    highScoreOnCurrentLevel = highScore.easy
} else if (currentLevel === '500') {
    highScoreOnCurrentLevel = highScore.medium
} else if (currentLevel === '200') {
    highScoreOnCurrentLevel = highScore.difficult
}

let snakeHeadX = 7
let snakeHeadY = 10

let velocityX = 1
let velocityY = 0

let snakes = [generateSnake(snakeHeadX, snakeHeadY)]

// display initial food and snake
const foodX = generateRandomPosDifferentThanSnakePos(snakes).x
const foodY = generateRandomPosDifferentThanSnakePos(snakes).y
generateFood(foodX, foodY)
const snakeHead = snakes[0]

updateUI()

window.addEventListener('keydown', changeDirection)
replayBtn.addEventListener('click', e => {
    e.preventDefault()
    window.location.reload()
})

quitBtn.addEventListener('click', () => {
    sessionStorage.setItem('currentLevel', '1000')
})


function changeDirection(e) {
    if (e.key === 'ArrowUp' && velocityY !== 1 && !onPause) {
        velocityX = 0
        velocityY = -1
    } else if (e.key === 'ArrowDown' && velocityY !== -1 && !onPause) {
        velocityX = 0
        velocityY = 1
    } else if (e.key === 'ArrowLeft' && velocityX !== 1 && !onPause) {
        velocityX = -1
        velocityY = 0

    } else if (e.key === 'ArrowRight' && velocityX !== -1 && !onPause) {
        velocityX = 1
        velocityY = 0
    } else if (e.key === ' ') { // Manage the pause fonctionnality
        if (!timer) {
            onPause = false
            togglePauseAlert()
            updateUI()
        } else {
            clearInterval(timer)
            timer = null
            onPause = true
            togglePauseAlert()
        }


    }
}
function updateUI() {
    timer = setInterval(() => {
        const food = document.querySelector('.food')

        if (
            snakeHeadX < 1 || snakeHeadX > 20 ||
            snakeHeadY < 1 || snakeHeadY > 20
        ) {
            showGameOverBox()
            updateHighScore(score, highScore, currentLevel)
            clearInterval(timer)
        }
        if (
            snakeHeadX === Number(food.style.gridColumnStart) &&
            snakeHeadY === Number(food.style.gridRowStart)
        ) {
            const newSnakeBodyPositionX = snakes.length === 1 ? 
            snakeHeadX : Number(snakes[snakes.length - 1].style.gridColumnStart)

            const newSnakeBodyPositionY = snakes.length === 1 ? 
            snakeHeadY : Number(snakes[snakes.length - 1].style.gridRowStart)

            const newSnakeBody = generateSnake(newSnakeBodyPositionX, newSnakeBodyPositionY)
            snakes.push(newSnakeBody)
            food.remove()
            const newFoodX = generateRandomPosDifferentThanSnakePos(snakes).x
            const newFoodY = generateRandomPosDifferentThanSnakePos(snakes).y
            generateFood(newFoodX, newFoodY)
            score++
        }
        
        /*Principe of the snakeBody part movement:
        The last part take the position of the previous part whom take another place 
        for his turn.
        */
        for (let i = snakes.length - 1; i > 0; i--) {
            if (
                snakes.length > 2 &&
                snakeHeadX === Number(snakes[i].style.gridColumnStart) &&
                snakeHeadY === Number(snakes[i].style.gridRowStart)

                ) {                    
                    showGameOverBox()
                    updateHighScore(score, highScore, currentLevel)
                    clearInterval(timer)
                    break
            }
            snakes[i].style.gridColumnStart = snakes[i-1].style.gridColumnStart
            snakes[i].style.gridRowStart = snakes[i-1].style.gridRowStart
        }

        snakeHeadX += velocityX
        snakeHeadY += velocityY
        snakeHead.style.gridColumnStart = snakeHeadX.toString()
        snakeHead.style.gridRowStart = snakeHeadY.toString()
        
        // update score and high-score for each game frame
        scoreElt.innerText = `Score: ${score}`
        highScoreElt.innerText = `High-score: ${highScoreOnCurrentLevel}`

    }, Number(currentLevel))
}


/**
 * 
 * @param {number} x 
 * @param {number} y 
 * @return {HTMLElement}
 */
export function generateFood(x, y) {
    const food = document.createElement('div')
    food.classList.add('food')
    food.style.gridRowStart = y.toString()
    food.style.gridColumnStart = x.toString()
    const grids = document.querySelector('#game__grids')
    grids.prepend(food)
    return food

}
/**
 * 
 * @param {number} x 
 * @param {number} y 
 * @return {HTMLElement} 
 */
export function generateSnake(x, y) {
    const snake = document.createElement('div')
    snake.classList.add('snake')
    snake.style.gridRowStart = y
    snake.style.gridColumnStart = x
    const grids = document.querySelector('#game__grids')
    grids.append(snake)
    return snake
}
/**
 * Show the game over box in center of the grids
 */
export function showGameOverBox() {
    const gameOvetElt = document.querySelector('#game-over')
    gameOvetElt.classList.remove('hide')
}
/**
 * Show pause menu after pressing space key
 */
export function togglePauseAlert () {
    const pauseElt = document.querySelector('#pause')
    pauseElt.classList.toggle('hide')
}

/**
 * 
 * @param {number} currentScore 
 * @typedef HighScore
 * @property {number} easy
 * @property {number} medium
 * @property {number} difficult
 * @param {HighScore} highScore 
 * @param {string} currentLevel
 */
export function updateHighScore(currentScore, highScore, currentLevel) {
    if (currentLevel === '1000' && currentScore > highScore.easy) {
        window.localStorage.setItem(
            'high-score',
            JSON.stringify({
                ...highScore,
                easy: currentScore
            })
            )
        
    } else if (currentLevel === '500' && currentScore > highScore.medium) {
        window.localStorage.setItem(
            'high-score',
            JSON.stringify({
                ...highScore,
                medium: currentScore
            })
            )
    } else if (currentLevel === '200' && currentScore > highScore.difficult) {
        window.localStorage.setItem(
            'high-score',
            JSON.stringify({
                ...highScore,
                difficult: currentScore
            })
            )
    } else {
        return
    }
}
/**
 * 
 * @param {HTMLElement[]} snakes 
 * @typedef Position
 * @property {number} x
 * @property {number} y
 * @return {Position}
 */
export function generateRandomPosDifferentThanSnakePos (snakes) {
    let x = Math.floor(Math.random() * 20) + 1
    let y = Math.floor(Math.random() * 20) + 1
    for (let snake of snakes) {
        if (Number(snake.style.gridColumnStart) === x && 
            Number(snake.style.gridRowStart) === y
            ) {
                x = Math.floor(Math.random() * 20) + 1
                y = Math.floor(Math.random() * 20) + 1
            }
    }
    return {
        x,
        y
    }
}
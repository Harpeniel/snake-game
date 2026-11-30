const levelSelect = document.querySelector('#level')
const easyHighScore = document.querySelector('#easy-high-score')
const mediumHighScore = document.querySelector('#medium-high-score')
const difficultHighScore = document.querySelector('#difficult-high-score')

if (!localStorage.getItem('high-score')) {
    localStorage.setItem('high-score', JSON.stringify({
        easy: 0,
        medium: 0,
        difficult: 0
    })
    )
}
easyHighScore.innerText = `Easy: ${JSON.parse(localStorage.getItem('high-score')).easy}`
mediumHighScore.innerText = `Medium: ${JSON.parse(localStorage.getItem('high-score')).medium}`
difficultHighScore.innerText = `Difficult: ${JSON.parse(localStorage.getItem('high-score')).difficult}`
if (!sessionStorage.getItem('currentLevel')) {
    sessionStorage.setItem('currentLevel', '1000')
}


window.addEventListener('load', () => {
    sessionStorage.setItem('currentLevel', '1000')
   
})
levelSelect.addEventListener('change', () => {
    window.sessionStorage.setItem('currentLevel', levelSelect.value)
})

let wGround = 200


let hGround = 600


let wTrace = 30
let hTrace = 60


let hCar = 80
let wCar = 40

let initialSpeed = 10
let speed = initialSpeed

let score = 0
let scoreCard = document.querySelector('.hud-score')
let carColors = ['red', 'rgb(77, 136, 67)', 'rgb(4, 23, 189)', 'rgb(255, 0, 93)', 'rgb(255, 221, 0)', 'orangered']
let position = 'left'
let xCar = (wGround - wTrace) / 2
let yCar = 80
let car = document.querySelector('.original-car')
let carDanger = document.querySelector('.other-car')
let topCarDanger = 0;
let positionCarDanger = 'left'
let time = 0
let gameOver = false
let initialDelayDone = false

let gameOverCard = document.querySelector('.game-over')
let finalScoreCard = document.getElementById('final-score')

let buttonRefresh = document.querySelector('.restart-btn')

function move(direction){
    if(direction == 'left' && position === 'right'){
        car.classList.toggle('car-left')
        car.classList.toggle('car-right')
        position ='left'
    }
    else if(direction == 'right' && position === 'left'){
        car.classList.toggle('car-left')
        car.classList.toggle('car-right')
        position = 'right'
    }

}

function run(){
    if(!initialDelayDone){
        if(!gameOver){
            requestAnimationFrame(run)
        }
        return
    }
    if(topCarDanger <= hGround - hCar){
        topCarDanger = topCarDanger + speed
        carDanger.style.top = topCarDanger + "px"
    }
    else{
        score++
        scoreCard.textContent = score.toString()
        speed = initialSpeed + Math.floor(score / 10)
        console.log(speed);
        
        topCarDanger= 0
        getRandomPositionCarDanger()
        
        carDanger.style.backgroundColor = carColors[Math.floor(Math.random()*7)]
        
    }
    checkCollision()
    

if(gameOver == false){
    requestAnimationFrame(run)
}
}

function checkCollision(){
    if(  topCarDanger > (hGround - 2 * hCar - yCar ) && topCarDanger< (hGround - yCar) && position == positionCarDanger){
        gameOver = true
        finalScoreCard.textContent = score.toString()
        gameOverCard.classList.remove('disappear')
        document.querySelector('.road').classList.add('game-over-paused')
        
    }
}

function restartGame(){
    window.location.reload();
}

document.body.addEventListener("keydown",e=>{
    if(e.code === 'ArrowLeft' || e.code === 'ArrowRight'){
        e.preventDefault();
        if(!gameOver){
            if(e.code === 'ArrowLeft') move('left');
            if(e.code === 'ArrowRight') move('right');
        }
    }
});

document.body.addEventListener("keypress",e=>{
    if(e.code === "Space"){
        e.preventDefault();
        if(gameOver){
            restartGame();
        }
    }
});

buttonRefresh.addEventListener('click',()=>{
    restartGame();
})

const initialPos = Math.random() < 0.5 ? 'left' : 'right'
position = initialPos
if (initialPos === 'left') {
    car.classList.add('car-left')
    car.classList.remove('car-right')
} else {
    car.classList.add('car-right')
    car.classList.remove('car-left')
}

topCarDanger = -hCar
carDanger.style.top = topCarDanger + "px"

setTimeout(() => {
    initialDelayDone = true
    topCarDanger = 0
    carDanger.style.top = "0px"

    const enemyPos = position === 'left' ? 'right' : 'left'
    positionCarDanger = enemyPos
    if (enemyPos === 'left') {
        carDanger.classList.add('car-left')
        carDanger.classList.remove('car-right')
    } else {
        carDanger.classList.add('car-right')
        carDanger.classList.remove('car-left')
    }
}, 2500)

const btnLeft = document.querySelector('.touch-left')
const btnRight = document.querySelector('.touch-right')

function handleTouch(direction){
    return (e) => {
        e.preventDefault()
        if(!gameOver){
            move(direction)
        }
    }
}

btnLeft.addEventListener('pointerdown', handleTouch('left'))
btnRight.addEventListener('pointerdown', handleTouch('right'))

requestAnimationFrame(run)

function getRandomPositionCarDanger(){
    let pos = Math.floor(Math.random()*2)
    positionCarDanger = ["left","right"][pos]    
    if(positionCarDanger == 'left'){
        if(!carDanger.classList.contains('car-left')){
            carDanger.classList.add('car-left')
            carDanger.classList.remove('car-right')
        }
    }
    else if(positionCarDanger == 'right'){
        if(!carDanger.classList.contains('car-right')){
            carDanger.classList.add('car-right')
            carDanger.classList.remove('car-left')
        }
    }
    
}


// service worker registering

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .then(registration => {
        console.log("Service Worker enregistré !");
      })
      .catch(error => {
        console.error("Erreur :", error);
      });
  });
}
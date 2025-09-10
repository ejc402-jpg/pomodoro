const bells = new Audio('./sounds/bells.mp3')
const startBtn = document.querySelector('.btn-start')
const session = document.querySelector('.minutes')
let myInterval;
let state = true
let originalSessionAmount = 0;
let totalSeconds;

const updateSeconds = () => {
    const minuteDiv = document.querySelector('.minutes')
    const secondDiv = document.querySelector('.seconds')

    totalSeconds--;

    let minutesLeft = Math.floor(totalSeconds/60)
    let secondsLeft = totalSeconds % 60

    if(secondsLeft < 10){
        secondDiv.textContent = '0' + secondsLeft;
    }
    else{
        secondDiv.textContent = secondsLeft;
    }
    minuteDiv.textContent = `${minutesLeft}`

    if(minutesLeft === 0 && secondsLeft === 0) {
        bells.play()
        clearInterval(myInterval)
        state = true
        startBtn.innerText = "RESET"
    }
}

const appTimer = () => {

    if(originalSessionAmount && state){
         session.textContent = originalSessionAmount
         startBtn.innerText = "START"
    }
    const sessionAmount = Number.parseInt(session.textContent)

    if(state){ // start the timer
        state=false;
        originalSessionAmount = sessionAmount
        totalSeconds = sessionAmount * 60;
        startBtn.innerText = 'PAUSE'
        myInterval = setInterval(updateSeconds, 1000);
    }

    else{ // switch between pause and resume
        if(myInterval){
            startBtn.textContent = "RESUME"
            clearInterval(myInterval)
            myInterval = null
        }
        else{
            startBtn.textContent = "PAUSE"
            myInterval = setInterval(updateSeconds, 1000);
        }
    }
}

startBtn.addEventListener('click', function(){
    if(document.querySelector('.minutes').innerText.length === 0){
        alert('Minutes cannot be empty.')
    }
    else{
        appTimer()
    }
});

document.querySelector('.minutes').addEventListener('keydown', function(key){
    if(document.querySelector('.minutes').innerText.length >= 3 && key.keyCode !==8 && !key.key.startsWith("Arrow")){
        key.preventDefault()
    }
    if((key.keyCode < 48 || key.keyCode > 57) && key.keyCode !== 8 && !key.key.startsWith("Arrow")){
        key.preventDefault()
    }
})
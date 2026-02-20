function selector(id) {
    return document.getElementById(id)
}

// clock hands
let secondHand = selector("secHand")
let minuteHand = selector("minHand")
let hourHand = selector("hourHand")

// clock digits
let hourTxt = selector("hours")
let minuteTxt = selector("minutes")
let secondTxt = selector("seconds")



let tickSound = new Audio("./assets/clock_sound.mp3")

let soundAllowed = true
document.body.addEventListener("click", function(){
    soundAllowed = !soundAllowed   // toggle

    if (soundAllowed) {
        tickSound.muted = false    // unmute
    } else {
        tickSound.muted = true     // mute
    }
}, )

// UI Time updation

function updateTime() {
    let time = new Date()

    let currentHour = time.getHours() % 12
    let currentMinute = time.getMinutes()
    let currentSecond = time.getSeconds()

    // console.log(currentHour,currentMinute,currentSecond)

    hourTxt.textContent = `${currentHour}`.padStart(2, "0")
    minuteTxt.textContent = `${currentMinute}`.padStart(2, "0")
    secondTxt.textContent = `${currentSecond}`.padStart(2, "0")

    let hdeg = 360 / 12 * currentHour - 90
    let mdeg = 360 / 60 * currentMinute - 90
    let sdeg = 360 / 60 * currentSecond - 90

    hourHand.style.transform = `translateY(-50%) rotate(${hdeg}deg)`
    minuteHand.style.transform = `translateY(-50%) rotate(${mdeg}deg)`
    secondHand.style.transform = `translateY(-50%) rotate(${sdeg}deg)`

}


setInterval(() => {
    updateTime()

    if (soundAllowed) {
        tickSound.currentTime = 0
        tickSound.play()
    }
}, 1000);
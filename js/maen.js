let count = 60;
let inputTime = document.getElementById("time")
let audio = document.getElementById("audio")
let stopBtn = document.getElementById("stop")
let continueBtn = document.getElementById("continue")


let sekundamer = setInterval(() => {
    let date = new Date();
    let time = date.toLocaleTimeString("it-IT");
    let currentTime = time.split(":").slice(0, 2).join(":");
    console.log(currentTime);

    if (inputTime.value === currentTime) {
        audio.play()
    }
}, 1000)

stopBtn.addEventListener("click" , function(){
    clearInterval(sekundamer)
    audio.pause()
})

continueBtn.addEventListener("click" , function(){
    audio.play()
})
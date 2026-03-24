var video = document.querySelector("#player1");
var volume_display = document.querySelector("#volumeDisplay");

window.addEventListener("load", function() {
    console.log("Hi")
})

function setStyle(){
    console.log("In setStyle")
    video.classList.toggle('oldSchool')
}

function play() {
	console.log("Play Video");
	video.play();
	volume_display.innerHTML = video.volume *100 + "%"
}

function pause() {
	console.log("Pause Video");
	video.pause()
}

document.querySelector("#play").addEventListener("click", play)
document.querySelector("#pause").addEventListener("click", pause)
document.querySelector("#vintage").addEventListener("click", setStyle)
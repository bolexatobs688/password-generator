

let time = document.getElementById("time");
let [seconds,mins,hours] = [0,0,0];
let timer;


function stopwatch(){
    seconds++;
    if (seconds == 60){
        seconds = 0;
        mins++;
    } 
    if( mins == 60){
        mins = 0;
        hours++;
    }
 time.textContent = hours + ":" + mins + ":" + seconds;

}

function start() {
    if (!timer) {
        timer = setInterval(stopwatch, 1000);
    }
}

function stop() {
    clearInterval(timer);
    timer = null;
}
function reset(){
    stop();
    [seconds,mins,hours] = [0,0,0];
    time.textContent = hours + ":" + mins + ":" + seconds;
}
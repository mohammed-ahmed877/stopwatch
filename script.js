const timeDisplay = document.getElementById("time");
 let ms =0;
let sec = 0;
let min = 0;
let hor = 0;

let interval = null;
function format(value ) {
    if (value < 10) {
        return "0 "+ value;
    }
    return value;
}

function start() {
    ms++;
    if(ms === 100){
        ms = 0;
    sec++;
    }
    
    if (sec === 60) {
        sec = 0;
        min++;
        if (min === 60) {
            min = 0;
            hor++;
        }
       }   timeDisplay.innerHTML = `${format(hor)} : ${format(min)} : ${format(sec)} : ${format(ms)}`;
interval = setTimeout(start, 10);



    }

function stop() {
    clearTimeout(interval);
    interval = null;
}


function reset(){
   clearInterval(interval)
    interval = null
    ms=0
    sec= 0
    min= 0
    hor = 0

  timeDisplay.innerHTML = "00 : 00 : 00 : 00";
}




// const timeDisplay = document.getElementById("time");

// let ms = 0;
// let sec = 0;
// let min = 0;
// let hor = 0;

// let interval = null;

// function format(value) {
//     if (value < 10) {
//         return "0" + value;
//     }
//     return value;
// }

// function updateTime() {
//     ms++;

//     if (ms === 100) {
//         ms = 0;
//         sec++;
//     }

//     if (sec === 60) {
//         sec = 0;
//         min++;
//     }

//     if (min === 60) {
//         min = 0;
//         hor++;
//     }

//     timeDisplay.innerHTML =
//         `${format(hor)}:${format(min)}:${format(sec)}:${format(ms)}`;
// }

// function start() {
//     if (interval !== null) return;

//     interval = setInterval(updateTime, 10);
// }

// function stop() {
//     clearInterval(interval);
//     interval = null;
// }

// function reset() {
//     clearInterval(interval);
//     interval = null;

//     ms = 0;
//     sec = 0;
//     min = 0;
//     hor = 0;

//     timeDisplay.innerHTML = "00:00:00:00";
// }
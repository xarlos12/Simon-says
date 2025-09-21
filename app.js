let gameseq = [];
let userseq = [];

let btns = ["yellow", "red", "purple", "green"];

let started = false;
let level = 0;
let h3 = document.querySelector("h3");

document.addEventListener("keypress", function() {
    if(started == false) {
         console.log("game started");
         started = true;
         levelup();
    }        
});
function gameflash(btn) {
    btn.classList.add("flash");
    setTimeout(function() {
        btn.classList.remove("flash");
    }, 250);

}
function userflash(btn) {
    btn.classList.add("userflash");
    setTimeout(function() {
        btn.classList.remove("userflash");
    }, 250);

}
function levelup() {
    userseq = [];
    level++;
    h3.innerText = `Level ${level}`;

    let randindx = Math.floor(Math.random() * 3);
    let randcolor = btns[randindx];
    let randbtn = document.querySelector(`.${randcolor}`);
    // console.log(randindx)
    // console.log(randbtn)
    // console.log(randcolor)
    gameseq.push(randcolor);
    console.log(gameseq);
    gameflash(randbtn);
}

function checkans(idx) {
    // console.log(`current level: ${level}`);
    // let idx = level -1 ;
    if(userseq[idx] === gameseq[idx]) {
        if(userseq.length == gameseq.length) {
            setTimeout(levelup, 1000);
        }
    } else {
        h3.innerHTML = `Game Over, your score is <b>${level}</b> <br> Press any key to restart`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function() {
            document.querySelector("body").style.backgroundColor = "white";
        }, 150);
        reset();
    }
}
function btnpress() {
    // console.log("btn was pressed");
    console.log(this);
    let btn = this;
    userflash(btn);

    usercolor = btn.getAttribute("id");
    // console.log(usercolor);
    userseq.push(usercolor);
    checkans(userseq.length-1);
}

let allbtns = document.querySelectorAll(".btn");
for(btn of allbtns) {
    btn.addEventListener("click", btnpress);
}
function reset() {
    gameseq = [];
    userseq = [];
    started = false;
    level = 0;
}
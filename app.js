let form = document.querySelector("form");
let hiddencontent = document.querySelector(".container");
let username,password;
form.addEventListener("submit", function(event){
    event.preventDefault();
    let user = document.querySelector("#user");
    let pass = document.querySelector("#pass");
    username = user.value;
    password = pass.value;
    let s3kret1 = "simen";
let s3kret2 = "abc123";
if(username == s3kret1 && password == s3kret2){
hiddencontent.style.display = "flex";
form.style.display = "none";
}
else
{
    console.log("Sorry Mate Check Username or Password")
    hiddencontent.style.display = "none";
}
});


 hiddencontent.style.display = "none";

let gameSeq=[];
let userSeq=[];
let highScore = 0;

let btns = ["yellow","red","green","blue"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress", function(){
    if(started == false){
        started = true;

        levelUp();
    }
});

let circle = document.querySelector(".circle");


circle.addEventListener("click", function(){
    if(started = true){
        started = false;
        levelUp();
        h2.innerHTML = `Game Started ! Level </b>${level} <br> `;
        circle.style.display = "none";
    }
});



function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(
        function(){
            btn.classList.remove("flash");
        }, 300);

}

function userFlash(btn) {
    btn.classList.add("userFlash");
    setTimeout(
        function(){
            btn.classList.remove("userFlash");
        }, 300);

}


function levelUp() {
    level++;
    h2.innerText = `Level ${level}`;
    userSeq = [];
    let randomIdx = Math.floor(Math.random() * 3 );
    let randColor = btns[randomIdx];
    let randBtn = document.querySelector(`.${randColor}`);

    gameSeq.push(randColor);
    gameFlash(randBtn);
}

function checkAns(idx){
    if(userSeq[idx]==gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp, 1000);
        }
    }
    else {
        if(level > highScore){
        highScore = level;
        h2.innerHTML = `Well Done ! Your New High Score is <b>${level}</b> <br> Press any key to restart`;
        let score = document.querySelector(".score");
        score.innerText = `User Highest Score: ${highScore}`
        } else {
            
        h2.innerHTML = `Game Over ! Your Score is <b>${level}</b> <br> Press any key to restart`;
        }
        document.querySelector("body").style.backgroundColor = "red";
        
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "cyan";
        }, 150);
        reset();
    }

}

function btnPress(){
    let btn = this;
    userFlash(btn);
    userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click", btnPress);
}


function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
    circle.style.display = "flex";
}


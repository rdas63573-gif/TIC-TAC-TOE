let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector(".reset");
let playbtn = document.querySelector("#play");
let msg = document.querySelector("#msg");
let messagecontainer = document.querySelector(".message");
let hidegame = document.querySelector(".hidegame");

let turnO = true;
let count = 0;

let win_pattern = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];

hidegame.classList.remove("hidegame");

const resetgame=()=>{
    turnO=true;
    count=0;
    enablebox();
    messagecontainer.classList.add("hide");
    hidegame.classList.remove("hidegame");
    resetbtn.classList.remove("hide");
}

boxes.forEach((box) => {
    box.addEventListener("click",() => {
        if(turnO){
            box.innerText="O";
            turnO=false;
        }else{
            box.innerText="X";
            turnO=true;
        }
        box.disabled=true;
        count++;

        let iswinner=checkwinner();
        if(count===9 && iswinner===false){
            drawgame();
        }

    });
});

const enablebox=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}

const disablebox=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}

const drawgame=()=>{
    msg.innerText="Game Draw!";
    messagecontainer.classList.remove("hide");
    hidegame.classList.add("hidegame");
    resetbtn.classList.add("hide");
    disablebox();
};

const showWinner=(winner)=>{
    msg.innerText=`Congratulations,Winner is ${winner}`;
    messagecontainer.classList.remove("hide");
    hidegame.classList.add("hidegame");
    resetbtn.classList.add("hide");
    disablebox();
};


const checkwinner=()=>{
    for(let pattern of win_pattern){

        let pos1val=boxes[pattern[0]].innerText;
        let pos2val=boxes[pattern[1]].innerText;
        let pos3val=boxes[pattern[2]].innerText;

        if(pos1val!="" && pos2val!="" && pos3val!=""){
            if(pos1val===pos2val && pos2val===pos3val){
                showWinner(pos1val);
                return true;
            }
        }
    }
    return false;
};

playbtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);
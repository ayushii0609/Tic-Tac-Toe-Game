let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset-btn");
let newGameBtn=document.querySelector("#new-btn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turnO = true;  //playerX playerO
let count=0;

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

const resetGame =  () => {
    turnO = true;
    count=0;
    enableBoxes();
    msgContainer.classList.add("hide");
}

boxes.forEach((box) => {
    box.addEventListener("click",() => {
        if(turnO){
            box.innerText = "O";
            box.classList.add("player-o");
            turnO=false;
        }
        else{
            box.innerText = "X";
            box.classList.add("player-x");
            turnO=true;
        }
        count++;
        box.disabled = true;

        checkWinner();
    });
});


const disableBoxes =() => {
    for(let box of boxes){
        box.disabled=true;
    }
}

const enableBoxes =() => {
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
        box.classList.remove("player-x", "player-o");
    }
};

const showWinner=(winner) => {
    if(winner === undefined && count===9) msg.innerText=`Game Draw \n Try Again`;
    else{
        msg.innerText=`Congratulations!! \n Winner is ${winner}`;
    }
    msgContainer.classList.remove("hide");
    disableBoxes();
};

//traverse every pattern
const checkWinner =() => {
    let winnerfound=false;
    for(let pattern of winPatterns){
        let pos1Value=boxes[pattern[0]].innerText;
        let pos2Value=boxes[pattern[1]].innerText;
        let pos3Value=boxes[pattern[2]].innerText;

        if(pos1Value!="" && pos2Value!="" && pos3Value!=""){
            if(pos1Value===pos2Value && pos2Value===pos3Value){
                showWinner(pos1Value);
                winnerfound=true;
            }
        }
    }
    if(!winnerfound && count===9) showWinner();
};

newGameBtn.addEventListener("click", resetGame);
resetbtn.addEventListener("click", resetGame);
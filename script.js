let box= document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset");

let turnO= true;
const winnigPattern=[
    [2,4,6],
    [0,4,8],
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8]
];

const resetGame = () => {
    box.forEach((box) => {
        box.innerText = "";
        box.style.pointerEvents = "auto";
    })
    turnO = true;
}

resetbtn.addEventListener("click", resetGame);

box.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("Box is clicked");
        if(turnO){
            turnO =false;
            box.innerText ="O";
            box.style.color = "red";
        }
        else{
            box.innerText ="X";
            box.style.color = "blue";
            turnO= true;
        }
        box.style.pointerEvents = "none";

        checkWinner();
    })
})

const checkWinner = () => {
    for(let pattern of winnigPattern){
        let a= box[pattern[0]].innerText;
        let b= box[pattern[1]].innerText;
        let c= box[pattern[2]].innerText;
        if(a===b && b===c && a!=""){
            if(a=='O') {
                console.log("Player 1 Wins");
                alert("Player 1 Wins");
            }
            else {
                console.log("Player 2 Wins");
                alert("Player 2 Wins");
            }
            box.forEach((box) => {
                box.style.pointerEvents = "none";
            })
        }
    }
}


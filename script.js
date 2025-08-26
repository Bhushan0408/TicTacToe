// let boxes = document.querySelectorAll(".box");
// let resetBtn = document.querySelectorAll("#resetBtn");
// let newGamebtn = document.querySelectorAll("#new-btn");
// let msgContainer = document.querySelectorAll(".msgcontainer.hide");
// let msg = document.querySelector("#msg");

// let turn0 = true; //player x ,player0

// const winPatterns=[
//     [0, 1, 2],
//     [0, 3, 6],
//     [0, 4, 8],
//     [1, 4, 7],
//     [2, 5, 8],
//     [2, 4, 6],
//     [3, 4, 5],
//     [6, 7, 8],
// ];



// boxes.forEach((box) => {
//     box.addEventListener("click",()=>{
//         console.log("box was clicked");
//         if(turn0){ //playero
//             box.innerText="0";
//             turn0= false;
//         } else{ // player x
//             box.innerText="x";
//             turn0=true;
//         }
//         box.disabled=true;

//         checkWinner();
//     })
// });

// const disableBoxes =() => {
//     for(let box of boxes) {
//         box.disabled = true ;

//     }
// }
// const showWinner=(winner) => {
//     msg.innerText = `Congratulation , Winner is ${winner}`;
//     msgContainer[0].classList.remove("hide");
//     disableBoxes();

// }

// const checkWinner = () => {
//     for (let pattern of winPatterns){
//         let pos1Val = boxes [pattern[0]].innerText;
//         let pos2Val = boxes [pattern[1]].innerText;
//         let pos3Val = boxes [pattern[2]].innerText;

//         if (pos1Val != "" && pos2Val != "" && pos3Val !=""){
//             if(pos1Val === pos2Val  && pos2Val=== pos3Val){
//                 console.log ("winner", pos1Val);

//                 showWinner(pos1Val);
//             }
//         }
//     }
// };
// // 🔧 ADDED: New Game button functionality
// newGamebtn[0].addEventListener("click", () => {
//     turn0 = true;
//     enableBoxes();
//     msgContainer[0].classList.add("hide");
// });

// // 🔧 ADDED: Reset button functionality
// resetBtn[0].addEventListener("click", () => {
//     turn0 = true;
//     enableBoxes();
//     msgContainer[0].classList.add("hide");
// });




let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#resetBtn");  
let newGameBtn = document.querySelector("#new-btn");    
let msgContainer = document.querySelector(".msgcontainer"); 
let msg = document.querySelector("#msg");

let turn0 = true; // player O, player X

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

// Player move
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turn0) {
            box.innerText = "O";   // ✅ capital O for clarity
            turn0 = false;
        } else {
            box.innerText = "X";
            turn0 = true;
        }
        box.disabled = true;
        checkWinner();
    });
});

// Disable all boxes
const disableBoxes = () => {
    boxes.forEach((box) => box.disabled = true);
};

// Enable & clear all boxes
const enableBoxes = () => {
    boxes.forEach((box) => {
        box.disabled = false;
        box.innerText = "";
    });
};

// Show winner
const showWinner = (winner) => {
    msg.innerText = `🎉 Congratulations! Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

// Check winner logic
const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                showWinner(pos1Val);
            }
        }
    }
};

// New Game button
newGameBtn.addEventListener("click", () => {
    turn0 = true;
    enableBoxes();
    msgContainer.classList.add("hide");
});

// Reset button
resetBtn.addEventListener("click", () => {
    turn0 = true;
    enableBoxes();
    msgContainer.classList.add("hide");
});

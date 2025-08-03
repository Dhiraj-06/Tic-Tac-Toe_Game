let cell = document.querySelectorAll(".cell");
let reset = document.querySelector("#reset");
let win = document.querySelector("#winner");
let comp = document.querySelector("#comp");
let frd = document.querySelector("#frd");

const winSit = [[0, 1, 2], [3,4,5], [6,7,8],[0,4,8],[0,3,6],[1,4,7],[2,5,8],[2,4,6]];
let flag = false;
let winner ;

let turn = true;
cell.forEach((c) => {
    c.addEventListener("click",() => {
        if(flag === false){
            if(c.innerHTML === ""){
                if(turn === true){
                    c.innerText = "X" ;
                    c.style.color = "red";
                } else {
                    c.innerText = "O";
                    c.style.color = "blue";
                }
                turn = !turn;
                winChecker();
                drawChecker();
            }
        }
    });
});

reset.onclick =() =>{
    flag = false;
    win.innerText = "";
    for(let i=0;i<9;i++){
        cell[i].innerText = "";
    }
}

function winChecker(){
    for(let i of winSit){
        if(cell[i[0]].innerText === cell[i[1]].innerText && cell[i[1]].innerText === cell[i[2]].innerText && (cell[i[0]].innerText === "X" || cell[i[0]].innerText === "O")){
            winner = cell[i[0]].innerText;
            flag = true;
            if(winner === "X"){
                win.innerHTML = "<h1 style='color:red'>Winner is X</h1>";
            } else {
                win.innerHTML = "<h1 style='color:blue'>Winner is O</h1>";
            }
            
        } 
    }
}

function drawChecker(){
    let count = 0;
    for(let i=0;i<9;i++){
        if(cell[i].innerText === ""){
            count++;
        }
    }
    if(count == 0){
        win.innerText = "Draw";
        flag = true;
    }
}



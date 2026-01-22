let values = [["","",""], ["","",""],["","",""] ];
let player = "X";
let count = 0;
let active = true;
function tileOne(id){
    console.log("Heard");
    if(values[0][0] == ""&&active){
        values[0][0] = player;
        const button = document.getElementById(id);
        button.textContent = player;
        handlePlayer();
    }
}

function tileTwo(id){
    if(values[0][1] == ""&&active){
        values[0][1] = player;
        const button = document.getElementById(id);
        button.textContent = player;
        handlePlayer();
    }
}

function tileThree(id){
    if(values[0][2] == ""&&active){
        values[0][2] = player;
        const button = document.getElementById(id);
        button.textContent = player;
        handlePlayer();
    }
}
function tileFour(id){
    if(values[1][0] == ""&&active){
        values[1][0] = player;
        const button = document.getElementById(id);
        button.textContent = player;
        handlePlayer();
    }
}
function tileFive(id){
    if(values[1][1] == ""&&active){
        values[1][1] = player;
        const button = document.getElementById(id);
        button.textContent = player;
        handlePlayer();
    }
}
function tileSix(id){
    if(values[1][2] == ""&&active){
        values[1][2] = player;
        const button = document.getElementById(id);
        button.textContent = player;
        handlePlayer();
    }
}
function tileSeven(id){
    if(values[2][0] == ""&&active){
        values[2][0] = player;
        const button = document.getElementById(id);
        button.textContent = player;
        handlePlayer();
    }
}
function tileEight(id){
    if(values[2][1] == ""&&active){
        values[2][1] = player;
        const button = document.getElementById(id);
        button.textContent = player;
        handlePlayer();
    }
}
function tileNine(id){
    if(values[2][2] == ""&&active){
        values[2][2] = player;
        const button = document.getElementById(id);
        button.textContent = player;
        handlePlayer();
    }
}


function checkWinner(){
    if(values[0][0] == values[0][1]&& values[0][0]==values[0][2]&&values[0][2] != ""){
        declareWinner();
    }else if(values[1][0] == values[1][1]&& values[1][0]==values[1][2]&&values[1][2] != ""){
        declareWinner();
    }else if(values[2][0] == values[2][1]&& values[2][0]==values[2][2]&&values[2][2] != ""){
        declareWinner();
    }else if(values[0][0] == values[1][0]&& values[1][0]==values[2][0]&&values[2][0] != ""){
        declareWinner();
    }else if(values[0][1] == values[1][1]&& values[1][1]==values[2][1]&&values[2][1] != ""){
        declareWinner();
    }else if(values[0][2] == values[1][2]&& values[1][2]==values[2][2]&&values[2][2] != ""){
        declareWinner();
    }else if(values[0][0] == values[1][1]&& values[0][0]==values[2][2]&&values[2][2] != ""){
        declareWinner();
    }else if(values[0][2] == values[1][1]&& values[1][1]==values[2][0]&&values[2][0] != ""){
        declareWinner();
    }else if(count == 9){
        active = false;
        const button = document.getElementById("reset");
        button.textContent = "Cat's game. Click to reset";
    }else{
        console.log("No Winner");
    }
}

function declareWinner(){
    active = false;
    const button = document.getElementById("reset");
    button.textContent = player + " wins. Click to reset";
}

function reset(){
    var buttonID = 0;
    active = true;
    count = 0;
    const resetBUtton = document.getElementById("reset");
    resetBUtton.textContent = "Reset";
    for(let i = 0; i<3; i++){
        for(let j = 0; j<3; j++){
            values[i][j] = "";
            const button = document.getElementById(buttonID.toString());
            buttonID++;
            button.textContent = "";
        }
    }
    player = "X";
}

function handlePlayer(){
    count++;
    checkWinner();
    if(player == "X"){
        player = "O";
    }else{
        player = "X";
    }
}
 let cscore = 0;
 let hscore = 0;
function getComputerChoice(){
  
    let c = Math.random();
    let compChoice = "";
    if (c>=0 && c < 0.4){
    compChoice = "Rock"   
    }
    else if (c>=0.4 && c < 0.7){
    compChoice = "Paper"    
    }
    else if (c>=0.7 && c < 1){
    compChoice = "Scissors"    
    }
    console.log("Computer plays " + compChoice);
    return compChoice;
}
function getHumanChoice(){
      let userinput =  prompt("Enter your choice: ");
      return userinput;
}


function result(CompMove,HumanMove){
    if(CompMove == "Rock" && HumanMove == "Scicssors"){
    console.log("Computer Wins");
    return "Computer Wins";
    }
else if(CompMove == "Paper" && HumanMove == "Rock"){
    console.log("Computer Wins");
    return "Computer Wins";
    }
else if(CompMove == "Scissors" && HumanMove == "Paper"){
    console.log("Computer Wins");
    return "Computer Wins";
    }
else{
    console.log("You win");
    return "You win";
    }
}

function fnl(){
   
    for(i=1;i<6;i++){
        console.log("Round Number: " + i  );
        const CC = getComputerChoice();
        const HC = getHumanChoice();
        const res = result(CC,HC)
        if(res == "You win"){
            hscore++;
        }
        else{
            cscore++;
        }
        console.log("Score: You: " + hscore + " Computer: " + cscore );
    }
    return hscore;
    return cscore;
    
     
}
fnl();

if (hscore > cscore){
    console.log("You won the game");
}
else if (cscore>hscore){
    console.log("Computer won the game");
}
else{
    console.log("It was a tie");
}
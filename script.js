 let userScore = 0;
 let compScore = 0;

 const intro = document.querySelector("#intro");
 const gameContainer = document.querySelector("#game-container");


const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");


const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

setTimeout(() => {
    intro.style.display = "none";
    gameContainer.classList.remove("hide");
} , 3000);

const genCompChoice = () =>{
const options = ["rock" , "paper" , "scissors"];
const randIdx =  Math.floor(Math.random() * 3);
    return options[randIdx];
 };

const dwarGame = () => {
    msg.innerText = `Its a DRAW!`;
     msg.style.backgroundColor = "grey";
};

const showWinner = (userWin , userChoice , compChoice) => {
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `you WIN! , your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }
    else
        {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `you LOSE! , ${compChoice} beats your ${userChoice}` ;
         msg.style.backgroundColor = "red";
    }
};

const playGame = (userChoice) => {
const compChoice = genCompChoice();

const playGame = (userChoice) => {
const compChoice = genCompChoice();
 
};

     if(userChoice === compChoice){
        dwarGame();
     }else{
        let userWin = true;
        if( userChoice === "rock"){
            userWin = compChoice === "paper" ? false : true;
        }else if ( userChoice === "paper"){
            userWin = compChoice === "scissors" ? false : true;
        } else{
           userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin , userChoice , compChoice);
     }
};


choices.forEach((choice) => {
      choice.addEventListener("click" , () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
      });
});
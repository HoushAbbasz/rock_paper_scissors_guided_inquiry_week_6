// set the player, computer, and score to 0
let playerScore = 0;
let computerScore = 0;
let ties = 0;

// randomly returns rock, paper, or scissors. This is going to be the computer's choice
let randChoice = () => {

    //  generates a 0, 1, or 2 randomly, with equal outcome probability. 
    let randNum = Math.floor((Math.random()*3));
    
    if(randNum === 0){
        return 'rock';
    
    } else if (randNum === 1){
        return 'paper';

    } else {
        return 'scissors';
    }
}

// returns the result of a single game
let gameResult = (randChoice, playerChoice) => {
    
    // if the player's choice and the computer's choice are the same, return 0 
    if (randChoice === playerChoice){
        return 0;

    // if one of the three condistions is met for the player to win, return 1
    } else if (

        (randChoice === "scissors" && playerChoice === "rock") ||

        (randChoice === "rock" && playerChoice === "paper") ||

        (randChoice === "paper" && playerChoice == "scissors")

        ){
        return 1;
        console.log('Player won!');
    }

    // if the player doesn't win or tie, the computer wins by default
    else{
        return 2;
    }
}


let playGame = () => {

    /* set the playerChoice variable to lowercase and remove all of 
    the white space before and after the playerChoice input string */
    let playerChoice = document.getElementById('playerChoice').value.toLowerCase().trim();

    /* if the player inputted something that isn't a valid choice, 
    populate the result element with an error message, only works if there is 
    an empty return at the end.
    */
    if (['rock', 'paper', 'scissors'].includes(playerChoice) === false) {
    document.getElementById('result').textContent = "Invalid input. Type rock, paper, or scissors.";
    return;
    }

    // gets a random choice for the computer's decision, using the randChoice function
    let computerChoice = randChoice();

    // gets the result of a game with the computer's choice and the player's decision
    let result = gameResult(computerChoice, playerChoice);

    /* if the result is a win, loss, or tie, then the 
    result element is populated with an appropriate message and the 
    appropriate score is incremented by 1*/ 
    if (result === 0) {
        ties++;
        document.getElementById('result').textContent = `Player: ${playerChoice} | Computer: ${computerChoice} \nIt's a tie!`;
        // populate the tieScore element with an updated version of the number of ties  
        document.getElementById('tieScore').textContent = ` Ties\n: ${ties} `;
    } else if (result === 1) {
        playerScore++;
        document.getElementById('result').textContent = `Player: ${playerChoice} | Computer: ${computerChoice} \nYou win! ${playerChoice} beats ${computerChoice}.`;
        // populate the playerScore element with an updated version of the player's score  
        document.getElementById('playerScore').textContent = `Player: ${playerScore} `;
    } else {
        computerScore++;
        document.getElementById('result').textContent = `Player: ${playerChoice} | Computer: ${computerChoice} \nYou lose! ${computerChoice} beats ${playerChoice}.`;
        // populate the computerScore element with an updated version of the computer's score  
        document.getElementById('computerScore').textContent = `Computer: ${computerScore} `;
    }

    // clears the playerChoice element after each round
    document.getElementById('playerChoice').value = '';
}



// reset game when the reset button is pressed 
let resetGame = () => {
    // resets the scores back to 0 
    playerScore = 0;
    computerScore = 0;
    ties = 0;

    // resets the content by accessing the element with the appropriate ids 
    document.getElementById('playerScore').textContent =`Player: ${playerScore}`;
    document.getElementById('computerScore').textContent =`Computer: ${playerScore}`;
    document.getElementById('tieScore').textContent =`Ties:\n ${playerScore}`;

    // resets result by accessing the element with the 'result' id
    document.getElementById('result').textContent = '';

    // sets the player's choice to an empty string by accessing the element with the 'playerChoice' id
    document.getElementById('playerChoice').value = '';
}

/* "document" refers to any HTML document that this JS file links to. 
"getElementByID" tells us which element we're working with by the element's ID attribute.
"addEventListener" waits for an event to happen and then executes a function, in this case, 
it waits for the user to click the play button and executes the playGame function*/ 
document.getElementById('playBtn').addEventListener('click', playGame);

document.getElementById('resetBtn').addEventListener('click', resetGame);


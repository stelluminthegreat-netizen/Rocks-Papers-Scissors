// Initialize user score and AI score
let userScore = 0
let aiScore = 0
/* 
  Initialize shortcut variabales such as "random" for math.random 
  Make the value of random a whole number
*/
/*
  Make a function called "getAiChoice" 
    Initilize variable "choice"
    Initialize variable for choices: Rock, Paper, Scissor
    Initialize a variable called "randomNum", generate a whole random number

    IF randomNum is equal to 1
      assign the value of "choice" to Rock
    ELSEIF random num is equal to 2
       assign the value of "choice" to Paper
    ELSEIF random num is equal to 3
       assign the value of "choice" to Scissor

    return "choice"
*/

function getAiChoice() {
  let randomNum = Math.floor(Math.random() * 3)
  console.log(randomNum)
  if (randomNum === 0) {
    return "rock"
  } else if (randomNum === 1) {
    return "paper"
  } else if (randomNum === 2) {
    return "scissor"
  }

  console.log(randomNum)
}
/*
  Make a function called "getUserChoice"
    Initialize variable "choice" and assign a value to it using "prompt"
    Turn the value of "choice" into all lower case

    IF choice is equal to "rock"
      return choice
    END

    IF choice is equal to "paper"
      return choice
    END

    IF choice is equal to "scissor"
      return choice
    END

    Initialize a variable called "recursiveValue"
    Call getUserChoice and assign it's return value to recursiveValue

    return recursiveValue
*/

function getUserChoice() {
  let choice = prompt("Rock, Paper, or Scissor?")
  choice = choice.toLowerCase()
  if (choice === "rock") {
    return choice
  } else if (choice === "paper") {
    return choice
  } else if (choice === "scissor") {
    return choice
  }

  let recursiveValue = getUserChoice()
  return recursiveValue
}

/*
  Make a function called "compareChoices" with two parameters: userChoice, aiChoice
    Write a statement that says "rock is greater than scissor, scissor is greater then paper, and paper is greater than rock"
    Only write IF statements for the possibilities of the user winning. If all is false, the Ai wins.

    IF userChoice == "rock" and aiChoice == "scissor"
      return "userWin"
    ELSEIF userChoice == "scissor" and aiChoice == "paper"
      return "userWin"
    ELSIF userChoice == "paper" and aiChoice == "rock"
      return "userWin"
    ELSEIF userChoice == aiChoice
      return "tie"
    END

    return "aiWin"
*/

function compareChoices(userChoice, aiChoice) {
  // console.log("user: " + userChoice)
  // console.log("AI: " + aiChoice)
  if (userChoice === "rock" && aiChoice === "scissor") {
    return "userWin"
  } else if (userChoice === "scissor" && aiChoice === "paper") {
    return "userWin"
  } else if (userChoice === "paper" && aiChoice === "rock") {
    return "userWin"
  } else if (userChoice == aiChoice) {
    return "tie"
  }

  return "aiWin"
}

/* 
  Make a function called "playRound" with two parameters: userChoice, AiChoice

    call compareChoices

    return the value of compareChoices
*/

function playRound(userChoice, aiChoice) {
  return compareChoices(userChoice, aiChoice)
}

/*
  Make a function called "playGame"
    Initialize variable called "validRoundsPlayed"
    WHILE validRoundsPlayed is not equal to 5
      call getUserChoice and getAiChoice
      call playRound()

      IF the returned value of playRound is "tie"
        tell user that round is invalid
        return
      END

      retured value of playRound will determine if the userScore gets incremented or the aiScore
      increment validRoundsPlayed by 1
    END
*/

function playGame() {
  let validRoundsPlayed = 0

  while (validRoundsPlayed != 5) {
    let roundResult = playRound(getUserChoice(), getAiChoice())
    
    if (roundResult === "tie") {
      alert("Tie!")
    }
    
    if (roundResult != "tie") {   
      if (roundResult === "userWin") {
        userScore += 1
      } else if (roundResult === "aiWin") {
        aiScore += 1
      }
      validRoundsPlayed += 1
      console.log("-------------- Round: " + validRoundsPlayed + "--------------")
      console.log("User score:" + userScore)
      console.log("AI score:" + aiScore)
      console.log("---------------- END OF" + validRoundsPlayed + '----------------')
    }
  }

  userScore = 0
  aiScore = 0
  return true
}

// WHILE true
//  prompt the player to playGame
//    IF yes
//      call playGame
//    END
//  END

while (true) {
  let userDecision = confirm("Play") 
  if (userDecision === true) {
    playGame()
  }
}
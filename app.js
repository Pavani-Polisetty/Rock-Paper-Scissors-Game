let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.getElementById("msg");

const userScorePara = document.getElementById("user-score");
const compScorePara = document.getElementById("computer-score");

const drawGame = () => {
  msg.innerText = "It's a tie!";
  msg.style.backgroundColor = "black";
};

const showResult = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userScorePara.innerText = userScore;
    msg.innerText = "You win! your " + userChoice + " beats " + compChoice;
    msg.style.backgroundColor = "lightgreen";
  } else {
    compScore++;
    compScorePara.innerText = compScore;
    msg.innerText =
      "Computer wins! " + compChoice + " beats your " + userChoice;
    msg.style.backgroundColor = "red";
  }
};

const generateCompChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * 3);
  return options[randomIndex];
};

const playRound = (userChoice) => {
  const compChoice = generateCompChoice();

  if (userChoice === compChoice) {
    drawGame();
  } else {
    let userWin = true;

    if (userChoice === "rock") {
      userWin = compChoice !== "paper";
    } else if (userChoice === "paper") {
      userWin = compChoice !== "scissors";
    } else {
      userWin = compChoice !== "rock";
    }

    showResult(userWin, userChoice, compChoice);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playRound(userChoice);
  });
});

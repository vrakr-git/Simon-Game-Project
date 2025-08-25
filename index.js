let gameStarted = false;
let userClickedPattern = [];
let gamePattern = [];
let buttonColors = ["red", "blue", "green", "yellow"];
let level = 0;

function nextSequence() {
  userClickedPattern = [];
  level++;
  $("h1").text(`Level ${level}`);

  let randomNumber = Math.floor(Math.random() * 4);
  let randomChosenColour = buttonColors[randomNumber];
  gamePattern.push(randomChosenColour);

  $(`#${randomChosenColour}`).fadeIn(100).fadeOut(100).fadeIn(100);
  playSound(randomChosenColour);
}

function playSound(name) {
  let audio = new Audio(`sounds/${name}.mp3`);
  audio.play();
}

function animatePress(currentColour) {
  $(`#${currentColour}`).addClass("pressed");
  setTimeout(() => {
    $(`#${currentColour}`).removeClass("pressed");
  }, 100);
}

function checkAnswer(currentLevel) {
  if (userClickedPattern[currentLevel] === gamePattern[currentLevel]) {
    console.log("success");

    if (userClickedPattern.length === gamePattern.length) {
      setTimeout(() => {
        nextSequence();
      }, 1000);
    }
  } else {
    console.log("wrong");
    playSound("wrong");
    $("body").addClass("game-over");
    $("h1").text("Game Over, Press Any Key to Restart");

    setTimeout(() => {
      $("body").removeClass("game-over");
    }, 200);

    startOver(); // reset everything
  }
}

function gameInitiationHandler() {
  if (!gameStarted) {
    gameStarted = true;
    level = 0;
    gamePattern = [];
    userClickedPattern = [];

    $("h1").text("Level 0");
    nextSequence();

    $(".btn").off("click"); // clean old handlers if any
    $(".btn").on("click", gameStartHandler);

    $("body").off("keypress", gameInitiationHandler); // prevent multiple triggers
  }
}

function gameStartHandler(event) {
  const userChosenColour = event.target.id;
  userClickedPattern.push(userChosenColour);
  playSound(userChosenColour);
  animatePress(userChosenColour);
  checkAnswer(userClickedPattern.length - 1);
}

function startOver() {
  // ✅ Reset all variables
  gameStarted = false;
  level = 0;
  gamePattern = [];
  userClickedPattern = [];

  $(".btn").off("click"); // Remove old click handlers
  $("body").off("keypress"); // remove any previous just in case
  $("body").on("keypress", gameInitiationHandler); // re-enable starting the game
}

// First time keypress listener
$("body").on("keypress", gameInitiationHandler);

var level = 1;
var colorVec = [];
var userColorVec = [];
let gameStart = false;
let color;
let clickEnable = false;

const beepSound = new Audio("assets/audio/beep.mp3");
const worngSound = new Audio("assets/audio/wrong.mp3");
const clickSound = new Audio("assets/audio/click.mp3");

$(document).ready(function() {

    // Desktop: press any key
    $(document).on("keypress", function() {
        if (!gameStart) {
            startGame();
        }
    });
    
    if (!gameStart) {
        $("button").click(function() {
            startGame();
        })
    }

    $("h1").on("click touchstart", function (e) {
        e.preventDefault(); // prevent double trigger on mobile
        
        if (!gameStart) {
            startGame();
        }
    });

    // if (window.matchMedia("(max-width: 768px)").matches) {
    //     $("h1").on("click touchstart", function (e) {
    //         e.preventDefault();
    //         if (!gameStart) {
    //             startGame();
    //         }
    //     });
    // }

});

function startGame() {
    $("h1").text("Level " + level);
    gameStart = true;
    game();
}

function game() {
    colorVecUpdate();
    userButtonInput();
}

function colorVecUpdate() {
    var num = Math.floor(Math.random() * 4 + 1);
    console.log("random num " + num);

    switch (num) {
        case 1: color = "red"; break;
        case 2: color = "green"; break;
        case 3: color = "blue"; break;
        case 4: color = "yellow"; break;
    }
    colorVec.push(color);

    buttonBeep(color);
}

function buttonBeep(buttonId) {
    $("#" + buttonId).addClass("buttonBeep");
    setTimeout(function() {
        $("#" + buttonId).removeClass("buttonBeep");
    }, 100);

    beepSound.play();
    clickEnable = true;
}

function userButtonInput() {
    $("button").off("click").on("click", function() {

        if (!clickEnable) return;

        var colorClicked = $(this).attr("id");
        userColorVec.push(colorClicked);
        console.log("User clicked:", colorClicked);

        buttonToggle(colorClicked);

        let currentIndex = userColorVec.length - 1;

        if (userColorVec[currentIndex] != colorVec[currentIndex]) {
            gameOver();
            return;
        }

        if (userColorVec.length === colorVec.length) {
            userColorVec = [];
            setTimeout(function() {
                update();
            }, 300);
            clickEnable = false;
        }
    });
}

function buttonToggle(buttonId) {
    $("#" + buttonId).addClass("buttonClick");
    setTimeout(function() {
        $("#" + buttonId).removeClass("buttonClick");
    }, 100);

    clickSound.play();
}

function gameOver() {
    $("h1").text("Game Over, Press Any Key or Tap here");

    $("body").addClass("gameover");
    setTimeout(function() {
        $("body").removeClass("gameover");
    }, 200);

    worngSound.play();

    level = 1;
    colorVec = [];
    userColorVec = [];
    gameStart = false;
}

function update() {
    level++;
    setTimeout(function() {
        $("h1").text("Level " + level);
        game();
    }, 100);
}

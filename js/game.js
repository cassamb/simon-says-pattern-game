
// General variables and functions
let com = [];
let user = [];
let round = 1;
let index = 0; // pattern
let roundText;
let scoreText;
let gameOver;
let finalScore;
let score = 0;
let colors = [];
let show = false;
let match = true;
let timer;
let tiles;
let restart;
let home;
let clicks = 0;


// Adding random "tile" to com array
function addRandom(){
    console.log("addRandom is started");
    console.log("Round " + round);
    let num = Math.floor(Math.random() * 9);
    com.push(num);
    console.log("com: " + com);
    
    switch (num){
        case 0:
            colors.push("redTile");
            break;
        case 1:
            colors.push("yellowTile");
            break;
        case 2:
            colors.push("greenTile");
            break;
        case 3:
            colors.push("blueTile");
            break;
        case 4:
            colors.push("grayTile");
            break;
        case 5:
            colors.push("orangeTile");
            break;
        case 6:
            colors.push("pinkTile");
            break;
        case 7:
            colors.push("purpleTile");
            break;
        case 8:
            colors.push("whiteTile");
            break;
        default:
            console.log("Something went wrong");
    }
}

// Comparing user input to computer generated pattern
function validate(){
    console.log("validate is started");
    console.log("round: " + round, "clicks " + clicks);
        if (user[clicks-1] != com[clicks-1]){
            match = false;
            console.log("GAME OVER");
            // Removing elements
            tiles.setVisible(false);
            scoreText.setVisible(false);
            roundText.setVisible(false);
            
            // Displaying elements
            gameOver.setVisible(true);
            finalScore.setText("Final Score: " + score);
            finalScore.setVisible(true);
            home.setVisible(true);
            
        } else {
            score++; // Increase score by one for each correct tile
        }
        
        scoreText.setText("Score: " + score);
        console.log("user: " + user);
    
    if ((clicks == round) && (match ==  true)){
        nextRound();
    }
}

function nextRound(){
    console.log("nextRound is started");
    
    // Prep for next round
    round++;
    roundText.setText("Round " + round);
     
    user = []; // reset user length to 0 for next round
    index = 0; // Reset index for com pattern
    clicks = 0;
    
    addRandom(); // Add next "color" to pattern
    show = true; // Show com pattern
}

// Create new scene
let gameScene = new Phaser.Scene("Game");

// Initializing the scene; preparing data
gameScene.init = function(){
    
}

// Loading game assets; loading images into memory
gameScene.preload = function(){
    // Loading images
    this.load.image("redTile", "assets/redTile.png");
    this.load.image("yellowTile", "assets/yellowTile.png");
    this.load.image("greenTile", "assets/greenTile.png");
    this.load.image("blueTile", "assets/blueTile.png");
    this.load.image("grayTile", "assets/grayTile.png");
    this.load.image("orangeTile", "assets/orangeTile.png");
    this.load.image("pinkTile", "assets/pinkTile.png");
    this.load.image("purpleTile", "assets/purpleTile.png");
    this.load.image("whiteTile", "assets/whiteTile.png");
    this.load.image("homeButton", "assets/homeButton.png");
    this.load.image("startButton", "assets/startButton.png");
}

// Adding preloaded objects to the game; called after preload
gameScene.create = function(){
    // Obtaining width and height of the scene from config 
    let gameW = this.sys.game.config.width;    
    let gameH = this.sys.game.config.height;
    
    // Title Screen Elements
    // Title text
    let title = this.add.text(gameW/8, gameH/4, "Pattern Matching Game", {
        font: "45px Arial",
        fill: "#ffffff",
        align: "center"
    });
    
    // Rules text
    let rules = this.add.text(gameW/16, gameH/2.25, "Welcome to the Pattern Matching Game! The objective is to copy the pattern being \ndisplayed. For every correct tile you get, you receive one point. If you select the\n wrong tile, the game ends. Simple enough? Let's get started!", {
        font: "15px Arial",
        fill: "#ffffff",
        align: "center"
    });
    
    // Inserting start button
    let start = this.add.sprite(gameW/2, gameH/1.4, "startButton");
    start.setScale(0.6);
    
    // In-Game Elements
    // Current round text
    roundText = this.add.text(gameW/20, gameH/10, "Round " + round, {
        font: "30px Arial",
        fill: "#ffffff",
        align: "center"
    });
    
    // Round should not be seen in title screen
    roundText.setVisible(false);
    
    // Score text
    scoreText = this.add.text(gameW/1.3, gameH/10, "Score: " + score, {
        font: "30px Arial",
        fill: "#ffffff",
        align: "center"
    });
    
    // Score text should not be seen upon starting game
    scoreText.setVisible(false);
    
    // Defining functions for spawning and hiding
    spawn = (tileName) => {
        tileP = this.add.sprite(gameW/2, gameH/4, tileName);
        tileP.setScale(0.35);
    }
    
    hide = (tileName) => {
        tileP.setVisible(false);
    }
    
    // Creating group of tile sprites as an array
    tiles = this.add.group([
        { // Red Tile
            key: "redTile",
            setXY: {
                x: gameW/2.9,
                y: gameH/2.2
            },
            setScale:{
                x: 0.3,
                y: 0.3
            }
        },
        { // Yellow Tile
            key: "yellowTile",
            setXY: {
                x: gameW/2,
                y: gameH/2.2
            },
            setScale:{
                x: 0.3,
                y: 0.3
            }
        },
        { // Green Tile
            key: "greenTile",
            setXY: {
                x: gameW/1.52,
                y: gameH/2.2
            },
            setScale:{
                x: 0.3,
                y: 0.3
            }
        },
        { // Blue Tile
            key: "blueTile",
            setXY: {
                x: gameW/2.9,
                y: gameH/1.55
            },
            setScale:{
                x: 0.3,
                y: 0.3
            }
        },
        { // Gray Tile
            key: "grayTile",
            setXY: {
                x: gameW/2,
                y: gameH/1.55
            },
            setScale:{
                x: 0.3,
                y: 0.3
            }
        },
        { // Orange Tile
            key: "orangeTile",
            setXY: {
                x: gameW/1.52,
                y: gameH/1.55
            },
            setScale:{
                x: 0.3,
                y: 0.3
            }
        },
        { // Pink Tile
            key: "pinkTile",
            setXY: {
                x: gameW/2.9,
                y: gameH/1.2
            },
            setScale:{
                x: 0.3,
                y: 0.3
            }
        },
        { // Purple Tile
            key: "purpleTile",
            setXY: {
                x: gameW/2,
                y: gameH/1.2
            },
            setScale:{
                x: 0.3,
                y: 0.3
            }
        },
        { // White Tile
            key: "whiteTile",
            setXY: {
                x: gameW/1.52,
                y: gameH/1.2
            },
            setScale:{
                x: 0.3,
                y: 0.3
            }
        }
    ]);
    
    // Make tile invisible upon starting the game
    tiles.setVisible(false);
    
    // Making sprites interactive
    Phaser.Actions.Call(tiles.getChildren(), function(tile){
        tile.setInteractive();
        
        tile.on("pointerdown", function(pointer){ // Pointer coordinates passed as argument to function
            let tName = tile.texture.key; // Obtaining name of whatever tile is clicked
            clicks++;
            console.log(tName + " was clicked"); // TESTING
            
            switch (tName){
                case "redTile":
                    user.push(0);
                    break;
                case "yellowTile":
                    user.push(1);
                    break;
                case "greenTile":
                    user.push(2);
                    break;
                case "blueTile":
                    user.push(3);
                    break;
                case "grayTile":
                    user.push(4);
                    break;
                case "orangeTile":
                    user.push(5);
                    break;
                case "pinkTile":
                    user.push(6);
                    break;
                case "purpleTile":
                    user.push(7);
                    break;
                case "whiteTile":
                    user.push(8);
                    break;
                default:
                    console.log("Something went wrong");
            }
            
            validate(); // Validate user input after every click
            
        });
    }, this); 
    
    // Game Over Elements
    // Game over text
    gameOver = this.add.text(gameW/4, gameH/3, "Game Over", {
        font: "60px Arial",
        fill: "#ff0000",
        align: "center"
    });
    
    gameOver.setVisible(false); // Hide game over text
    
    finalScore = this.add.text(gameW/3.25, gameH/2, "Final Score: " + score, {
            font: "40px Arial",
            fill: "#ffffff",
            align: "center"
        });
    
    finalScore.setVisible(false);
    
    home = this.add.sprite(gameW/2, gameH/1.4, "homeButton");
    home.setScale(0.6);
    
    home.setVisible(false);
    
    // Making the start button interactive
    start.setInteractive();
    start.on('pointerdown', function(){
        console.log("Game Started");
        // Remove Elements
        start.setVisible(false); // Remove start button
        title.setVisible(false); // Remove title text
        rules.setVisible(false); // Remove rules of game
        
        // Display Elements
        tiles.setVisible(true); // Display tiles
        roundText.setVisible(true); // Display round
        scoreText.setVisible(true); // Display score
        
        // Starting first round
        addRandom();
        show = true;
    });
    
    // Making the home button interactive
    home.setInteractive();
    home.on('pointerdown', function(){
        console.log("Restarting game");
        location.reload();
    });
    
    // Displaying info about sprites and game scene to console
    console.log(tiles);
    console.log(this);
};

// Loop that runs constantly; frame is updated every second
gameScene.update = function(){
    if (show == true){
        function timerCall(){
            console.log("timerCall is started");
            timer = setInterval(function showPattern(){
                spawn(colors[index]);
    
                if(index < round){

                    setTimeout(function(){
                        hide(colors[index]);
                    }, 500);

                } else {
                    clearInterval(timer);
                }
                index++;
            }, 1000);
        }
        timerCall();
        show = false;
    }
}

// Set configuration of game; how the game will be rendered in the browser
let config = {
    type: Phaser.AUTO, // Phaser will use WebGL if possible and canvas otherwise
    width: 640,
    height: 360,
    scene: gameScene // Can be multiple, but in this case only one
};

// Instantiate new game and pass configuration settings
let game = new Phaser.Game(config);
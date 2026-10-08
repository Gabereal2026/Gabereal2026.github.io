$(function () {
  // initialize canvas and context when able to
  canvas = document.getElementById("canvas");
  ctx = canvas.getContext("2d");
  window.addEventListener("load", loadJson);

  function setup() {
    if (firstTimeSetup) {
      halleImage = document.getElementById("player");
      projectileImage = document.getElementById("projectile");
      cannonImage = document.getElementById("cannon");
      $(document).on("keydown", handleKeyDown);
      $(document).on("keyup", handleKeyUp);
      firstTimeSetup = false;
      //start game
      setInterval(main, 1000 / frameRate);
    }

    // Create walls - do not delete or modify this code
    createPlatform(-50, -50, canvas.width + 100, 50); // top wall
    createPlatform(-50, canvas.height - 10, canvas.width + 100, 200, "rgb(118, 0, 233)"); // bottom wall
    createPlatform(-50, -50, 50, canvas.height + 500); // left wall
    createPlatform(canvas.width, -50, 50, canvas.height + 100); // right wall

    //////////////////////////////////
    // ONLY CHANGE BELOW THIS POINT //
    //////////////////////////////////

    // TODO 1 - Enable the Grid
    // toggleGrid();


    // TODO 2 - Create Platforms
    createPlatform(100, 650, 50, 10, " red");
  createPlatform(300, 600, 50, 10, "green");
  createPlatform(500, 500, 100, 10, "green");
  createPlatform(400, 350, 300, 10, "green");
  createPlatform(700, 350, 10, 250, "green");
  createPlatform(700, 600, 210, 10, "gold");
  createPlatform(600, 500, 10, 300, "green");
  createPlatform(900, 400, 10, 200, "green");
  createPlatform(1000, 550, 10, 250, "green");
  createPlatform(1000, 550, 300, 20, "green");
  createPlatform(950, 650, 20, 20, "green");
  createPlatform(900, 400, 250, 20, "green");
  createPlatform(1300, 250, 20, 300, "green");
  createPlatform(700, 250, 600, 20, "green");
  createPlatform(700, 250, 10, 100, "green");
  createPlatform(1200, 420, 20, 20, "green");
 



    // TODO 3 - Create Collectables
   createCollectable ("diamond", 800, 500, )
  createCollectable ("diamond", 550, 450, )
  createCollectable ("diamond", 1250, 475, )


    
    // TODO 4 - Create Cannons
    createCannon("right", 350, 1600);
  createCannon("left", 550, 1700);
  createCannon("top", 250, 2000);

    
    
    //////////////////////////////////
    // ONLY CHANGE ABOVE THIS POINT //
    //////////////////////////////////
  }

  registerSetup(setup);
});



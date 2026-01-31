$(document).ready(function () {
  let isOpen = false;
  let musicPlayed = false;

  $(".container")
    .mouseenter(function () {
      if (!isOpen) {
        $(".card").stop().animate(
          { top: "-90px" },
          "slow"
        );
      }
    })
    .mouseleave(function () {
      if (!isOpen) {
        $(".card").stop().animate(
          { top: "5px" },
          "slow"
        );
      }
    });

 $(".card").click(function () {
    // If not open, open it
    if (!isOpen) {
      // On mobile, we might need to stop the hover 'peek' animation explicitly
      $(".card").stop(); 
      
      $(this).addClass("open");
      isOpen = true;
      
      // Play music on click
      if (!musicPlayed) {
        const audio = document.getElementById('background-music');
        // Mobile browsers require user interaction to play audio. 
        // This click counts as interaction.
        audio.play().catch(e => console.log('Audio play failed:', e));
        musicPlayed = true;
      }
      
      // Start hearts animation
      $('#heartsCanvas').show();
      initHearts();
    }
  });

});

// Hearts animation inspired by Infinite Hearts
var canvasHearts;
var stageHearts;
var containerHearts;
var captureContainersHearts;
var captureIndexHearts;

function initHearts() {
  canvasHearts = document.getElementById("heartsCanvas");
  stageHearts = new createjs.Stage(canvasHearts);
  canvasHearts.width = window.innerWidth;
  canvasHearts.height = window.innerHeight;

  var w = canvasHearts.width;
  var h = canvasHearts.height;

  containerHearts = new createjs.Container();
  stageHearts.addChild(containerHearts);

  captureContainersHearts = [];
  captureIndexHearts = 0;

  for (var i = 0; i < 100; i++) {
    var heart = new createjs.Shape();
    heart.graphics.beginFill(createjs.Graphics.getHSL(Math.random() * 30 - 45, 100, 50 + Math.random() * 30));
    heart.graphics.moveTo(0, -12).curveTo(1, -20, 8, -20).curveTo(16, -20, 16, -10).curveTo(16, 0, 0, 12);
    heart.graphics.curveTo(-16, 0, -16, -10).curveTo(-16, -20, -8, -20).curveTo(-1, -20, 0, -12);
    heart.y = -100;

    containerHearts.addChild(heart);
  }

  for (i = 0; i < 100; i++) {
    var captureContainer = new createjs.Container();
    captureContainer.cache(0, 0, w, h);
    captureContainersHearts.push(captureContainer);
  }

  createjs.Ticker.timingMode = createjs.Ticker.RAF;
  createjs.Ticker.on("tick", tickHearts);
}

function tickHearts(event) {
  var w = canvasHearts.width;
  var h = canvasHearts.height;
  var l = containerHearts.numChildren;

  captureIndexHearts = (captureIndexHearts + 1) % captureContainersHearts.length;
  stageHearts.removeChildAt(0);
  var captureContainer = captureContainersHearts[captureIndexHearts];
  stageHearts.addChildAt(captureContainer, 0);
  captureContainer.addChild(containerHearts);

  for (var i = 0; i < l; i++) {
    var heart = containerHearts.getChildAt(i);
    if (heart.y < -50) {
      heart._x = Math.random() * w;
      heart.y = h * (1 + Math.random()) + 50;
      heart.perX = (1 + Math.random() * 2) * h;
      heart.offX = Math.random() * h;
      heart.ampX = heart.perX * 0.1 * (0.15 + Math.random());
      heart.velY = -Math.random() * 2 - 1;
      heart.scale = Math.random() * 2 + 1;
      heart._rotation = Math.random() * 40 - 20;
      heart.alpha = Math.random() * 0.75 + 0.05;
      heart.compositeOperation = Math.random() < 0.33 ? "lighter" : "source-over";
    }
    var int = (heart.offX + heart.y) / heart.perX * Math.PI * 2;
    heart.y += heart.velY * heart.scaleX / 2;
    heart.x = heart._x + Math.cos(int) * heart.ampX;
    heart.rotation = heart._rotation + Math.sin(int) * 30;
  }

  captureContainer.updateCache("source-over");
  stageHearts.update(event);
}

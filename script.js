const canvas = document.getElementById("canvas");
const context = canvas.getContext("2d");

const BALL_RADIUS = 14;
const SCREEN_WIDTH = 700;
const SCREEN_HEIGHT = 500;
let BALL_INIT_SPEED = 4;

canvas.width = SCREEN_WIDTH;
canvas.height = SCREEN_HEIGHT;

let counter = 1;
let circles = [];

let addedOn10 = false;
let addedOn20 = false;
let addedOn30 = false;
let addedOn40 = false;

let gameOver = false;

class Circle {

  constructor(xpos, ypos, radius, speed, color) {

    this.xpos = xpos;
    this.ypos = ypos;
    this.radius = radius;
    this.speed = speed;
    this.color = color;

    if (Math.random() >= 0.5) {

      this.dx = 1 * this.speed;
    }else {

      this.dx = -1 * this.speed;
    }

    if (Math.random() >= 0.5) {

      this.dy = 1 * this.speed;
    }else {

      this.dy = -1 * this.speed;
    }
  }

  draw(context) {

    context.beginPath();

    context.lineWidth = 2;
    context.arc(this.xpos, this.ypos, this.radius, 0, Math.PI * 2, false);
    context.fillStyle = this.color;
    context.fill();

    context.closePath();
  }

  mouseHit() {
    this.dy = Math.abs(this.dy);
    this.dx = 0;
  }

  update() {

    this.draw(context);

    if(!gameOver) {

      if((this.xpos + this.radius) > SCREEN_WIDTH) {
        
        this.dx = -this.dx;
      }

      if((this.xpos - this.radius) < 0) {

        this.dx = -this.dx;
      }

      if((this.ypos - this.radius) < 0) {

        this.dy = -this.dy;
      }

      if((this.ypos + this.radius) > SCREEN_HEIGHT) {

        this.dy = -this.dy;
      }
    }

    this.xpos += this.dx;
    this.ypos += this.dy;
  }
}

function getDistance(xpos1, ypos1, xpos2, ypos2) {

  return Math.sqrt(Math.pow(xpos2 - xpos1, 2) + Math.pow(ypos2 - ypos1, 2));
}

function randomNumber(min, max) {

  return Math.random() * (max - min) + min;
}

function getRandomX() {
  
  return randomNumber(BALL_RADIUS * 2, SCREEN_WIDTH - (BALL_RADIUS * 2));
}

function getRandomY() {
  
  return randomNumber(BALL_RADIUS * 2, SCREEN_HEIGHT - (2 * BALL_RADIUS));
}

const intervalId = setInterval(() => {
  
  if(!gameOver) {

    document.getElementById('timer').innerHTML = counter;
    counter++;
  }
}, 1000);

function verifyCollision(circle1, circle2) {

  let circlesDistance = getDistance(circle1.xpos, circle1.ypos, circle2.xpos, circle2.ypos);

  if(circlesDistance <= (BALL_RADIUS * 2)) {

    //In case that the circles overlap
    let overlap = (circlesDistance - (circle1.radius + circle2.radius)) / 2;

    circle1.xpos = circle1.xpos - overlap * (circle1.xpos - circle2.xpos) / circlesDistance;
    circle1.ypos = circle1.ypos - overlap * (circle1.ypos - circle2.ypos) / circlesDistance;

    circle2.xpos = circle2.xpos + overlap * (circle1.xpos - circle2.xpos) / circlesDistance;
    circle2.ypos = circle2.ypos + overlap * (circle1.ypos - circle2.ypos) / circlesDistance;

    //Collision resolution

    let xNorm = circle1.xpos - circle2.xpos;
    let yNorm = circle1.ypos - circle2.ypos;

    xNorm = Math.sign(xNorm) * BALL_INIT_SPEED;
    yNorm = Math.sign(yNorm) * BALL_INIT_SPEED;

    circle1.dx = xNorm;
    circle1.dy = yNorm;

    circle2.dx = -1 * xNorm;
    circle2.dy = -1 * yNorm;
  }
}

function increaseCirclesSpeed(valueToIncrease) {

  BALL_INIT_SPEED += valueToIncrease;
}

function updateCircle() {

  requestAnimationFrame(updateCircle);

  context.clearRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);

  circles.forEach((circle, index) => {

    circle.update();
  });

  if(counter == 10 && !addedOn10 && !gameOver) {

    circles.push(new Circle(getRandomX(), getRandomY(), BALL_RADIUS, BALL_INIT_SPEED, "red"));
    increaseCirclesSpeed(1);
    addedOn10 = true;
  }

  if(counter == 20 && !addedOn20 && !gameOver) {

    circles.push(new Circle(getRandomX(), getRandomY(), BALL_RADIUS, BALL_INIT_SPEED, "red"));
    increaseCirclesSpeed(1);
    addedOn20 = true;
  }

  if(counter == 30 && !addedOn30 && !gameOver) {

    circles.push(new Circle(getRandomX(), getRandomY(), BALL_RADIUS, BALL_INIT_SPEED, "red"));
    increaseCirclesSpeed(1);
    addedOn30 = true;
  }

  if(counter == 40 && !addedOn40 && !gameOver) {

    circles.push(new Circle(getRandomX(), getRandomY(), BALL_RADIUS, BALL_INIT_SPEED, "red"));
    increaseCirclesSpeed(1);
    addedOn40 = true;
  }

  let circles_num = circles.length;

  for(var i = 0; i < (circles_num - 1); i++) {
    
    for(var j = i; j < circles_num; j++) {
        
      if(i != j) {
      
        verifyCollision(circles[i], circles[j]);
      }
        
    }
  }
}

function restartGame() {

  counter = 1;
  addedOn10 = false;
  addedOn20 = false;
  addedOn30 = false;
  addedOn40 = false;
  BALL_INIT_SPEED = 4;
  circles = [];
  initCircles();
  gameOver = false;
}

function verifyMouseCollision(mouseXPos, mouseYPos, circle) {

  return getDistance(circle.xpos, circle.ypos, mouseXPos, mouseYPos) <= (BALL_RADIUS * 2);
}

function getMousePos(canvas, evt) {

  var rect = canvas.getBoundingClientRect();
  return {
    x: evt.clientX - rect.left,
    y: evt.clientY - rect.top
  };
}

function endGame() {

  gameOver = true;

  circles.forEach((circ, ind) => {

    circ.mouseHit();
  });
}

canvas.addEventListener('mousemove', (event) => {
  
  var mousePos = getMousePos(canvas, event);

  const clientX = mousePos.x;
  const clientY = mousePos.y;

  circles.forEach((circle, index) => {

    if(verifyMouseCollision(clientX, clientY, circle)) {

      endGame();
    }
  });
});

function initCircles() {

  circles.push(new Circle(getRandomX(), getRandomY(), BALL_RADIUS, BALL_INIT_SPEED, "red"));
  circles.push(new Circle(getRandomX(), getRandomY(), BALL_RADIUS, BALL_INIT_SPEED, "red"));
  circles.push(new Circle(getRandomX(), getRandomY(), BALL_RADIUS, BALL_INIT_SPEED, "red"));

  circles.forEach((circle, index) => {

    circle.draw(context);
  });
}

initCircles();
updateCircle();
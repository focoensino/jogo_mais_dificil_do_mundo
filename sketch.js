var ladrao, area1, area2,laser1, laser2,laser3,laser4,laser5,laser6,laser7,laser8,laser9,paredes;
var estadoJogo;

function setup() {
  createCanvas(600, 200);
  montarJogo();
  estadoJogo = 'parado';
}

function draw() {
  background(0);


  if (estadoJogo == 'parado') {
    textSize(20);
    fill('white');
    text('Pressione ESPAÇO para iniciar', 150, 130);

    if (keyDown('SPACE')) {
      laser1.velocityY = 5;
      laser2.velocityY = -5;
       laser3.velocityY = 5;
      laser4.velocityY = -5;
       laser5.velocityY = 5;
      laser6.velocityY = -5;
       laser7.velocityY = 5;
      laser8.velocityY = -5;
       laser9.velocityY = 5;
      
      estadoJogo = 'play';
    }
  }

  if (estadoJogo == 'play') {
    laser1.bounceOff(paredes);
    laser2.bounceOff(paredes);
    
    laser3.bounceOff(paredes);
    laser4.bounceOff(paredes);

    laser5.bounceOff(paredes);
    laser6.bounceOff(paredes);

    laser7.bounceOff(paredes);
    laser8.bounceOff(paredes);

    laser9.bounceOff(paredes);
    




    if (keyDown('left')) {
      ladrao.x = ladrao.x - 8;
    } else if (keyDown('right')) {
      ladrao.x = ladrao.x + 8;
    } else if (keyDown('up')) {
      ladrao.y = ladrao.y - 8;
    } else if (keyDown('down')) {
      ladrao.y = ladrao.y + 8;
    } 

    ladrao.collide(paredes);

    if (ladrao.isTouching(laser1) || ladrao.isTouching(laser2) || ladrao.isTouching(laser3) || ladrao.isTouching(laser4) || ladrao.isTouching(laser5)|| ladrao.isTouching(laser6)|| ladrao.isTouching(laser7)|| ladrao.isTouching(laser8)|| ladrao.isTouching(laser9)) {
      estadoJogo = 'gameOver';
    }

    if (ladrao.isTouching(area1)) {
      estadoJogo = 'winner';
    }
  }

  if (estadoJogo == 'gameOver') {
    fimDeJogo()
    fill('#FF00FF')
    textSize(30)
    text('you lost ',250,110)
    textSize(15)
    text('aperte R para Reiniciar',230,130)
    
    if(keyDown('r')){
  estadoJogo = 'parado'
      
      montarJogo()
      
    }
  }

  if (estadoJogo == 'winner') {
  
    fimDeJogo()
    textSize(30)
    fill('#FF1493')
    text('you win',250,110)
    
    textSize(15)
    text('aperte R para Reiniciar',230,130)
    
    if(keyDown('r')){
      estadoJogo = 'parado' 
      montarJogo()
    }
}
    drawSprites();
}

function montarJogo() {
  
    ladrao = createSprite(10, 100, 20, 20);
  ladrao.shapeColor = 'purple';
  

  area1 = createSprite(590, 100, 100, 300);
  area1.shapeColor = 'blue';
  
  
  area2 = createSprite(10, 100, 100, 300);
  area2.shapeColor = 'blue'
  
  

  laser1 = createSprite(100, 4, 10, 20);
  laser1.shapeColor = 'red';

  laser2 = createSprite(150, 200, 10, 20);
  laser2.shapeColor = 'red';
  
  laser3 = createSprite( 200, 4, 10, 20);
  laser3.shapeColor = 'red';

  laser4 = createSprite(250, 200, 10, 20);
  laser4.shapeColor = 'red';
  
  laser5 = createSprite(300, 4, 10, 20);
  laser5.shapeColor = 'red';

  laser6 = createSprite(350, 200, 10, 20);
  laser6.shapeColor = 'red';
  
  laser7 = createSprite(400, 4, 10, 20);
  laser7.shapeColor = 'red';

  laser8 = createSprite(450, 200, 10, 20);
  laser8.shapeColor = 'red';

  laser9 = createSprite(500, 4, 10, 20);
  laser9.shapeColor = 'red';


  paredes = createEdgeSprites();
}

function fimDeJogo() {
  ladrao.remove()
  laser1.remove()
  laser2.remove()
   area1.remove()
  laser3.remove()
  laser4.remove()
   area2.remove()
  laser5.remove()
  laser6.remove()
  laser7.remove()
  laser8.remove()
  laser9.remove()
}

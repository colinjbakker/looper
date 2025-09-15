import { Application, Container } from "pixi.js";
import { Game } from "./game";

(async () => {
  const app = new Application();
  await app.init({ background: "#ffffff", resizeTo: window });
  document.getElementById("pixi-container")!.appendChild(app.canvas);

  const g = new Game();
  const container = new Container();
  
  for(let i = 0; i < 5; i++){
    g.addPlayer();
  }
  g.createBorders();

  container.x = 0;
  container.y = app.screen.height / 4;
  app.stage.addChild(container);

  for(let j = 0; j < g.borders.length; j++){
    g.borders[j].initializeGraphics(app);
  }

  for(let k = 0; k < g.players.length; k++){
    g.players[k].initializeGraphics(app);
    container.addChild(g.players[k].box);
    container.addChild(g.players[k].wrapbox);
  }

  for(let j = 0; j < g.borders.length; j++){
    container.addChild(g.borders[j].divider);
  }

  app.ticker.add((time) => {
    g.update(time.deltaTime, app, container);
  });
})();


/*
let scoreA = 400;
  let scoreB = 500;

  const divider = new Graphics()
  .rect(0, 0, 4, app.screen.height)
  .fill(0xFFFFFF);

  divider.x = app.screen.width / 2 - 2;
  divider.y = 0;

  const left = new Graphics().rect(0,0,app.screen.width/2, app.screen.height).fill('red');
  left.eventMode = 'static';
  left.on('pointerdown', () => console.log("left"));


  const right = new Graphics().rect(0,0,app.screen.width/2, app.screen.height).fill('blue');
  right.eventMode = 'static';
  right.on('pointerdown', () => console.log("right"));

  divider.addChild(left);
  divider.addChild(right);

  app.stage.addChild(divider);

  const textA = new Text({
    text: scoreA.toString(),
    style: {
      fontFamily: 'Arial',
      fontSize: 24,
      fill: 0xffffff,
      align: 'center',
    }
  });
  textA.x = -textA.width - 10;
  textA.y = app.screen.height / 2;
  divider.addChild(textA);

  const textB = new Text({
    text: scoreB.toString(),
    style: {
      fontFamily: 'Arial',
      fontSize: 24,
      fill: 0xffffff,
      align: 'center',
    }
  });
  textB.x = 10;
  textB.y = app.screen.height / 2;
  divider.addChild(textB);

  app.ticker.add((time) => {
    divider.x += (scoreA - scoreB) / (scoreA + scoreB) * time.deltaTime;
    left.x = -divider.x;
    left.width = divider.x;
    right.width = app.screen.width - divider.x;
  });

*/
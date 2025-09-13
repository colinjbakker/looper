import { Application, Assets, Container, Graphics, Sprite } from "pixi.js";
import { Button } from '@pixi/ui';

(async () => {
  // Create a new application
  const app = new Application();

  // Initialize the application
  await app.init({ background: "#1099bb", resizeTo: window });

  // Append the application canvas to the document body
  document.getElementById("pixi-container")!.appendChild(app.canvas);


  const container = new Container();

  app.stage.addChild(container);

  var buttonGraphics = new Graphics()
  .rect(0,0,100,75)
  .fill(0xFFFFFF);
  const button = new Button(
    buttonGraphics
  );

  buttonGraphics.tint = 'green';

  button.onPress.connect(() => buttonGraphics.tint= 'blue');
  button.onHover.connect(()=> buttonGraphics.tint = 'red');
  button.onOut.connect(()=> buttonGraphics.tint = 'green');

  container.addChild(button.view);

  container.x = app.screen.width / 2;
  container.y = app.screen.height / 2;

  container.pivot.x = container.width / 2;
  container.pivot.y = container.height / 2;
})();

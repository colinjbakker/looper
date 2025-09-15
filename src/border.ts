import { Application, Container, Graphics } from "pixi.js";

export class Border {
    position: number;

    divider!: Graphics;

    constructor(position: number){
        this.position = position;
    }

    initializeGraphics(app: Application){
        this.divider = new Graphics().rect(0,0,4, app.screen.height / 2).fill('black');

        this.divider.x = this.position * app.screen.width;
    }

    update(app: Application) {
        this.divider.x = this.position * app.screen.width;
    }

    destroy(container: Container){
        container.removeChild(this.divider);
    }

}
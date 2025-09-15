import { Application, Container, Graphics, Text} from "pixi.js";
import { Border } from "./border";

function hsvToHex(h: number, s: number, v: number) {
    h = h / 360;
    const i = Math.floor(h * 6);
    const f = h * 6 - i;
    const p = v * (1 - s);
    const q = v * (1 - f * s);
    const t = v * (1 - (1 - f) * s);
    
    let r: number = 0, g: number = 0, b: number = 0;
    switch (i % 6) {
        case 0: r = v, g = t, b = p; break;
        case 1: r = q, g = v, b = p; break;
        case 2: r = p, g = v, b = t; break;
        case 3: r = p, g = q, b = v; break;
        case 4: r = t, g = p, b = v; break;
        case 5: r = v, g = p, b = q; break;
    }
    
    r = Math.round(r * 255);
    g = Math.round(g * 255);
    b = Math.round(b * 255);
    
    return (r << 16) | (g << 8) | b;
}

export class Player {
    id: number;
    leftScore: number = 0;
    rightScore: number = 0;
    leftPlayer!: Player;
    rightPlayer!: Player;

    leftBorder!: Border;
    rightBorder!: Border;

    leftText!: Text;
    rightText!: Text;

    box!: Graphics;
    wrapbox!: Graphics;


    constructor(id: number){
        this.id = id;
    }

    onClick = () =>  {
        this.leftScore++;
        this.leftText.text = this.leftScore.toString();
        this.rightScore++;
        this.rightText.text = this.rightScore.toString();
        this.rightText.x = -this.rightText.width - 10;
    };

    initializeGraphics(app: Application) {
        this.leftText = new Text({
            text: this.leftScore.toString(),
            style: {
                fontFamily: 'Arial',
                fontSize: 24,
                fill: 0x000000,
                align: 'center',
            }
        });
        this.leftText.x = 10;
        this.leftText.y = app.screen.height / 4;
        this.leftBorder.divider.addChild(this.leftText);

        this.rightText = new Text({
            text: this.rightScore.toString(),
            style: {
                fontFamily: 'Arial',
                fontSize: 24,
                fill: 0x000000,
                align: 'center',
            }
        });
        this.rightText.x = -this.rightText.width - 10;
        this.rightText.y = app.screen.height / 4;
        this.rightBorder.divider.addChild(this.rightText);

        const goldenRatio = 0.618033988749;
        const hue = (this.id * goldenRatio) % 1;
        const colorhex = hsvToHex(hue * 360, 0.7, 0.9);

        this.box = new Graphics().rect(0,0, 1, app.screen.height / 2).fill(colorhex);
        this.wrapbox = new Graphics().rect(0,0,1,app.screen.height / 2).fill(colorhex);
        
        const rightx = this.rightBorder.position;
        const leftx = this.leftBorder.position;

        const width = (rightx - leftx + 1) % 1;
        
        this.box.width = width * app.screen.width;
        this.box.x =  (rightx - width) * app.screen.width;
        this.wrapbox.width = width * app.screen.width;
        this.wrapbox.x = leftx * app.screen.width;

        this.box.eventMode="static";
        this.wrapbox.eventMode='static';
        this.box.on("pointerdown", this.onClick);
        this.wrapbox.on("pointerdown", this.onClick);
    }

    update(app: Application){
        const rightx = this.rightBorder.position;
        const leftx = this.leftBorder.position;

        const width = (rightx - leftx + 1) % 1;
        
        this.box.width = width * app.screen.width;
        this.box.x =  (rightx - width) * app.screen.width;
        this.wrapbox.width = width * app.screen.width;
        this.wrapbox.x = leftx * app.screen.width;
    }

    destroy(container: Container) {
        container.removeChild(this.box);
        container.removeChild(this.wrapbox);
    }
}
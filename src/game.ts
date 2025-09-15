import { Application, Container } from "pixi.js";
import { Border } from "./border";
import { Player } from "./player";

export class Game {
    players: Player[] = [];
    borders: Border[] = [];

    addPlayer() {
        const p = new Player(this.players.length);
        if(this.players.length > 0){
            const last = this.players[this.players.length - 1];
            const first = this.players[0];
            last.rightPlayer = p;
            p.leftPlayer = last;

            p.rightPlayer = first;
            first.leftPlayer = p;

        }
        this.players.push(p);
    }

    createBorders() {
        for(let i: number = 0; i < this.players.length; i ++){
            const b = new Border(i / this.players.length);
            if(i < this.players.length - 1){
                this.players[i].rightBorder = b;
                this.players[i+1].leftBorder = b;
            } else{
                this.players[i].rightBorder = b;
                this.players[0].leftBorder = b;
            }
            this.borders.push(b);
        }
    }

    eliminate(player: Player, container: Container){
        console.log("eliminate: ", player.id);
        player.leftPlayer.rightPlayer = player.rightPlayer;
        player.rightPlayer.leftPlayer = player.leftPlayer;

        player.leftPlayer.rightBorder = player.leftBorder;
        player.rightPlayer.leftBorder = player.leftBorder;

        player.rightBorder.destroy(container);
        player.destroy(container);

        console.log(this.borders.length, this.players.length);
        this.borders = this.borders.filter(b => b !== player.rightBorder);
        this.players = this.players.filter(p => p !== player);

        console.log(this.borders.length, this.players.length);
    }

    update(dt: number, app: Application, container: Container){
        for(let i = 0; i < this.players.length; i++){
            const p1 = this.players[i];
            const p2 = p1.rightPlayer;
            const b = p1.rightBorder;
            const diffVal = (p1.rightScore - p2.leftScore) * dt * 0.0001;
            
            b.position += diffVal;
            if(b.position < 0){
                b.position = 0.9999;
            }

            if(b.position >= 1){
                b.position = 0;
            }
        }

        for(let i = 0; i < this.players.length; i++){
            const b1 = this.players[i].leftBorder;
            const b2 = this.players[i].rightBorder;

            const width = (b2.position - b1.position + 1) % 1;
            
            if(width <= 0.001){
                this.eliminate(this.players[i], container);
            }
        }

        for(let j = 0; j < this.borders.length; j++){
            this.borders[j].update(app);
        }

        for(let k = 0; k < this.players.length; k++){
            this.players[k].update(app);
        }



    }
}
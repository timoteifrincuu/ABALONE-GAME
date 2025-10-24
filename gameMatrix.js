
function isMouseOverBall(ball) {
    let d = dist(mouseX, mouseY, 330 + ball.column * 30, 175 + ball.line * 50);
    return d < 50 / 2;
}

const tabla = new Array(11);
for (i = 0; i <= 10; i++) {
    a = new Array(19);
    for (j = 0; j <= 18; j++) {
        a[j] = {
            ball: 3,
            line: i,
            column: j,
            afisare: function afisare() {
                stroke("black");
                strokeWeight(0.5);

                let mouseIsOver = isMouseOverBall(this);
                if (this.ball == 2) {
                    let gradient = drawingContext.createRadialGradient(330 + this.column * 30 - 50 / 4, 175 + this.line * 50 - 50 / 4, 1, 330 + this.column * 30, 175 + this.line * 50, 50 / 2);
                    gradient.addColorStop(0, 'darkgray');
                    if (mouseIsOver) {
                        gradient.addColorStop(1, 'rgb(151,39,39)');
                    }
                    if(!mouseIsOver&&actiuni!=0){
                        if(lungime==1){
                            if(this.line==randPrimaBila&&this.column==coloanaPrimaBila){
                                gradient.addColorStop(1, 'rgb(151,39,39)');
                            }
                        }
                        if(lungime==2){
                            if(this.line==randPrimaBila&&this.column==coloanaPrimaBila){
                                gradient.addColorStop(1, 'rgb(151,39,39)');
                            }
                            else if(this.line==randADouaBila&&this.column==coloanaADouaBila){
                                gradient.addColorStop(1, 'rgb(151,39,39)');
                            }
                        }
                        if(lungime==3){
                            if(this.line==randPrimaBila&&this.column==coloanaPrimaBila){
                                gradient.addColorStop(1, 'rgb(151,39,39)');
                            }
                            else if(this.line==randADouaBila&&this.column==coloanaADouaBila){
                                gradient.addColorStop(1, 'rgb(151,39,39)');
                            }
                            else if(this.line==randATreiaBila&&this.column==coloanaATreiaBila){
                                gradient.addColorStop(1, 'rgb(151,39,39)');
                            }
                        }
                    }
                    gradient.addColorStop(1, 'black');
                    drawingContext.fillStyle = gradient;
                    circle(330 + this.column * 30, 175 + this.line * 50, 50);
                }

                else if (this.ball == 1) {
                    let gradient = drawingContext.createRadialGradient(330 + this.column * 30 - 50 / 4, 175 + this.line * 50 - 50 / 4, 1, 330 + this.column * 30, 175 + this.line * 50, 50 / 2);
                    gradient.addColorStop(0, 'darkgray');
                    
                    if (mouseIsOver) {
                        gradient.addColorStop(1, 'rgb(49,94,38)');
                    } 
                    if(!mouseIsOver&&actiuni!=0){
                        if(lungime==1){
                            if(this.line==randPrimaBila&&this.column==coloanaPrimaBila){
                                gradient.addColorStop(1, 'rgb(49,94,38)');
                            }
                        }
                        if(lungime==2){
                            if(this.line==randPrimaBila&&this.column==coloanaPrimaBila){
                                gradient.addColorStop(1, 'rgb(49,94,38)');
                            }
                            else if(this.line==randADouaBila&&this.column==coloanaADouaBila){
                                gradient.addColorStop(1, 'rgb(49,94,38)');
                            }
                        }
                        if(lungime==3){
                            if(this.line==randPrimaBila&&this.column==coloanaPrimaBila){
                                gradient.addColorStop(1, 'rgb(49,94,38)');
                            }
                            else if(this.line==randADouaBila&&this.column==coloanaADouaBila){
                                gradient.addColorStop(1, 'rgb(49,94,38)');
                            }
                            else if(this.line==randATreiaBila&&this.column==coloanaATreiaBila){
                                gradient.addColorStop(1, 'rgb(49,94,38)');
                            }
                        }
                    }
                    gradient.addColorStop(1, 'rgb(255, 230, 167)');
                    drawingContext.fillStyle = gradient;
                    circle(330 + this.column * 30, 175 + this.line * 50, 50);
                }
 
                else if (this.ball == 0) {
                    fill(187, 148, 87);
                    let gradient = drawingContext.createRadialGradient(
                    330 + this.column * 30 + 40 / 4, 180 + this.line * 50 + 50 / 4, 1, 330 + this.column * 30, 175 + this.line * 50, 50 / 2);
                    gradient.addColorStop(0, 'rgb(187, 148, 87)');
                    gradient.addColorStop(1, 'rgb(13, 13, 13)');
                    drawingContext.fillStyle = gradient;
                    circle(330 + this.column * 30, 175 + this.line * 50, 40);
                }
            }
        }
        tabla[i] = a;
    }
}

for (i = 1; i <= 9; i++) {
    if (i <= 5) {
        for (j = 6 - i; j <= 12 + i; j = j + 2) {
            tabla[i][j + 1].ball = 4;
            if (i <= 2)
                tabla[i][j].ball = 1;
            else
                tabla[i][j].ball = 0;
        }
        tabla[i][12 + i + 1].ball = 3;
    }
    else {
        for (j = i - 4; j <= 22 - i; j = j + 2) {
            tabla[i][j + 1].ball = 4;
            if (i >= 8)
                tabla[i][j].ball = 2;
            else
                tabla[i][j].ball = 0;
        }
        tabla[i][23 - i].ball = 3;
    }
}

tabla[3][7].ball = 1;
tabla[3][9].ball = 1;
tabla[3][11].ball = 1;
tabla[7][7].ball = 2;
tabla[7][9].ball = 2;
tabla[7][11].ball = 2;



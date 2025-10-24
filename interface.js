
function setup() {
    createCanvas(1500, 750);

    inputName1 = createInput('Second player');
    inputName1.position(1270, 60);
    inputName1.changed(setPlayerInputName);
    inputName1.style('background-color','#FFE6A7');
    inputName2 = createInput('First player');
    inputName2.position(1270, 30);
    inputName2.changed(setPlayerInputName);
    inputName2.style('background-color','#FFE6A7');
}

function draw() {
    background(255, 230, 167);
    drawHexagon1(600, 425, 350);
    drawHexagon2(600, 425, 280);
    for (i = 0; i <= 10; i++) {
        for (j = 0; j <= 18; j++) {
            tabla[i][j].afisare();
        }
    }
    if (scorePlayerBlack == winnerScore) {
        blackWinPopup(600, 425, 280);
    }
    else if (scorePlayerWhite == winnerScore) {
        whiteWinPopup(600, 425, 280);
    }
    menu();
    header();
}


function mouseClicked() {
    console.log('Mouse clicked at', mouseX, mouseY);
    for (i = 0; i <= 10; i++) {
        for (j = 0; j <= 18; j++) {
            if (tabla[i][j].ball == 0 || tabla[i][j].ball == 1 || tabla[i][j].ball == 2) {
                let radius;
                if (tabla[i][j].ball == 0)
                    radius = 20;
                else
                    radius = 25
                if (dist(mouseX, mouseY, 330 + tabla[i][j].column * 30, 175 + tabla[i][j].line * 50) <= radius) {
                    buttonLogic(tabla[i][j].line, tabla[i][j].column);
                    console.log("selectat:" + tabla[i][j].column + " " + tabla[i][j].line);
                }
            }
        }
    }

    if (mouseX >= 1220 && mouseX <= 1220 + 260 && mouseY >= 500 && mouseY <= 500 + 100) {
        scorePlayerBlack = 0;
        scorePlayerWhite = 0;
        player = 2;
        playerWaiting = 1;
        actiuni = 0;

        for (i = 1; i <= 9; i++) {
            if (i <= 5) {
                for (j = 6 - i; j <= 12 + i; j = j + 2) {
                    if (i <= 2)
                        tabla[i][j].ball = 1;
                    else
                        tabla[i][j].ball = 0;
                }
            }
            else {
                for (j = i - 4; j <= 22 - i; j = j + 2) {
                    if (i >= 8)
                        tabla[i][j].ball = 2;
                    else
                        tabla[i][j].ball = 0;
                }
            }
        }

        tabla[3][7].ball = 1;
        tabla[3][9].ball = 1;
        tabla[3][11].ball = 1;
        tabla[7][7].ball = 2;
        tabla[7][9].ball = 2;
        tabla[7][11].ball = 2;
    }
}

function drawHexagon1(x, y, radius) {
    stroke(48, 29, 17);
    fill(99, 66, 33);
    strokeWeight(3);
    beginShape();
    for (let angle = 0; angle < TWO_PI; angle += TWO_PI / 6) {
        let vx = x + cos(angle) * radius;
        let vy = y + sin(angle) * radius;
        vertex(vx, vy);
    }
    endShape(CLOSE);
}

function drawHexagon2(x, y, radius) {
    stroke(48, 29, 17);
    fill(99, 66, 33);
    strokeWeight(1);
    beginShape();
    for (let angle = 0; angle < TWO_PI; angle += TWO_PI / 6) {
        let vx = x + cos(angle) * radius;
        let vy = y + sin(angle) * radius;
        vertex(vx, vy);
    }
    endShape(CLOSE);
}

function blackWinPopup(x, y, radius) {
    fill(48, 29, 17);
    beginShape();
    for (let angle = 0; angle < TWO_PI; angle += TWO_PI / 6) {
        let vx = x + cos(angle) * radius;
        let vy = y + sin(angle) * radius;
        vertex(vx, vy);
    }
    endShape(CLOSE);
    textSize(32);
    fill(255, 230, 167)
    stroke(0);
    strokeWeight(3);
    textSize(80);
    text(playerName2+' won', 600, 430);
}

function whiteWinPopup(x, y, radius) {
    fill(255, 230, 167)
    beginShape();
    for (let angle = 0; angle < TWO_PI; angle += TWO_PI / 6) {
        let vx = x + cos(angle) * radius;
        let vy = y + sin(angle) * radius;
        vertex(vx, vy);
    }
    endShape(CLOSE);
    textSize(32);
    fill(48, 29, 17);
    stroke(0);
    strokeWeight(3);
    textSize(80);
    text(playerName1+' won', 600, 430);
}

function menu() {
    textFont('Brush Script MT');

    fill(99, 66, 33);
    strokeWeight(2);
    rect(1200, 100, 300, 650);

    //new game button
    fill(49, 94, 38);
    rect(1220, 500, 260, 100);
    fill(255, 230, 167);
    textSize(40);
    text('New game', 1350, 560);

    //player turn status
    fill(255, 230, 167);
    rect(1220, 360, 260, 100);
    fill(48, 29, 17);
    textSize(40);
    if (player == 1) {
        fill(255, 230, 167);
        rect(1220, 360, 260, 100);
        fill(48, 29, 17);
        textSize(40);
        text(playerName1 + "'s turn", 1350, 420);
    }
    else {
        fill(48, 29, 17);
        rect(1220, 360, 260, 100);
        fill(255, 230, 167);
        textSize(40);
        text(playerName2 + " 's turn", 1350, 420);
    }

    //player score 
    fill(48, 29, 17);
    rect(1220, 220, 120, 100);
    fill(255, 230, 167);
    text(scorePlayerBlack, 1280, 285);

    fill(255, 230, 167);
    rect(1360, 220, 120, 100);
    fill(48, 29, 17);
    text(scorePlayerWhite, 1415, 285);

    fill(255, 230, 167);
    text('Player score', 1350, 200);
}

function deseneazaLogo(x, y) {
    // Desenăm hexagonul
    stroke(255, 230, 167);
    strokeWeight(2);
    fill(0, 0, 0, 0);
    hexagon(x, y, 45);

    // Desenăm cercul
    fill(255, 230, 167);
    stroke(255, 230, 167);
    ellipse(x, y, 65, 65);

    // Adăugăm litera "A"
    fill(99, 66, 33);
    textSize(50);
    textAlign(CENTER, CENTER);
    text('A', x, y);
}

function hexagon(x, y, radius) {
    beginShape();
    for (let angle = 0; angle < TWO_PI; angle += TWO_PI / 6) {
        let vx = x + cos(angle) * radius;
        let vy = y + sin(angle) * radius;
        vertex(vx, vy);
    }
    endShape(CLOSE);
}

function header() {
    strokeWeight(2);
    fill(99, 66, 33);
    rect(0, 0, 1500, 100);
    fill(255, 230, 167);
    textSize(80);
    text("ABALONE", 600, 60);
    textAlign(CENTER);

    // Adăugăm logo-ul în header
    deseneazaLogo(100, 50);
}

function setPlayerInputName() {
    playerName1 = inputName1.value();
    playerName2 = inputName2.value();
}

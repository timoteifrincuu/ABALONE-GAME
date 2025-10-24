function buttonLogic(i, j) {
    if (actiuni == 0) {
        if (tabla[i][j].ball == player) {
            randPrimaBila = i;
            coloanaPrimaBila = j;
            lungime=1;
            actiuni++;
        }
    }
    else if (actiuni == 1) {
        if (tabla[i][j].ball == 0) {
            if (((i == randPrimaBila - 1 || i == randPrimaBila + 1) && (j == coloanaPrimaBila - 1 || j == coloanaPrimaBila + 1)) || (i == randPrimaBila && (j == coloanaPrimaBila - 2 || j == coloanaPrimaBila + 2))) {
                tabla[i][j].ball = player;
                tabla[randPrimaBila][coloanaPrimaBila].ball = 0;
                aux = player;
                player = playerWaiting;
                playerWaiting = aux;
                actiuni = 0;
            }
            else {
                actiuni = 0;
            }
        }
        else if (tabla[i][j].ball == player) {
            if (((i == randPrimaBila - 1 || i == randPrimaBila + 1) && (j == coloanaPrimaBila - 1 || j == coloanaPrimaBila + 1)) || (i == randPrimaBila && (j == coloanaPrimaBila + 2 || j == coloanaPrimaBila - 2))) {
                randADouaBila = i;
                coloanaADouaBila = j;
                actiuni++;
                lungime = 2;
                if (randPrimaBila >= randADouaBila) {
                    celMaiMareRandSelectat = randPrimaBila;
                    celMaiMicRandSelectat = randADouaBila;
                }
                else {
                    celMaiMareRandSelectat = randADouaBila;
                    celMaiMicRandSelectat = randPrimaBila;
                }
                if (coloanaPrimaBila >= coloanaADouaBila) {
                    jmax = coloanaPrimaBila;
                    jmin = coloanaADouaBila;
                }
                else {
                    jmax = coloanaADouaBila;
                    jmin = coloanaPrimaBila;
                }
                if (celMaiMicRandSelectat == celMaiMareRandSelectat) {
                    typeOfThreeBallGroup = 1;
                }
                else if ((randPrimaBila == celMaiMicRandSelectat && coloanaPrimaBila == jmax) || (randADouaBila == celMaiMicRandSelectat && coloanaADouaBila == jmax)) {
                    typeOfThreeBallGroup = 2;
                }
                else {
                    typeOfThreeBallGroup = 3;
                }
            }
            else if (((i == randPrimaBila - 2 || i == randPrimaBila + 2) && (j == coloanaPrimaBila - 2 || j == coloanaPrimaBila + 2)) || (i == randPrimaBila && (j == coloanaPrimaBila + 4 || j == coloanaPrimaBila - 4))) {
                randATreiaBila = i;
                coloanaATreiaBila = j;
                randADouaBila = (randPrimaBila + randATreiaBila) / 2;
                coloanaADouaBila = (coloanaPrimaBila + coloanaATreiaBila) / 2;
                lungime = 3;
                actiuni++;
                if (randPrimaBila >= randATreiaBila) {
                    celMaiMareRandSelectat = randPrimaBila;
                    celMaiMicRandSelectat = randATreiaBila;
                }
                else {
                    celMaiMareRandSelectat = randATreiaBila;
                    celMaiMicRandSelectat = randPrimaBila;
                }
                if (coloanaPrimaBila >= coloanaATreiaBila) {
                    jmax = coloanaPrimaBila;
                    jmin = coloanaATreiaBila;
                }
                else {
                    jmax = coloanaATreiaBila;
                    jmin = coloanaPrimaBila;
                }
                if (i == randPrimaBila) {
                    typeOfThreeBallGroup = 1;
                }
                else if ((randPrimaBila == celMaiMicRandSelectat && coloanaPrimaBila == jmax) || (randATreiaBila == celMaiMicRandSelectat && coloanaATreiaBila == jmax)) {
                    typeOfThreeBallGroup = 2;
                }
                else {
                    typeOfThreeBallGroup = 3;
                }
            }
        }
        else {
            actiuni = 0;
        }
    }
    else if (actiuni == 2) {
        if (typeOfThreeBallGroup == 1) {
            if (i == celMaiMareRandSelectat - 1) {
                if (j == jmin - 1) {
                    if (lungime == 2) {
                        if ((tabla[randPrimaBila - 1][coloanaPrimaBila - 1].ball == 0) && (tabla[randADouaBila - 1][coloanaADouaBila - 1].ball == 0)) {
                            tabla[randPrimaBila - 1][coloanaPrimaBila - 1].ball = player;
                            tabla[randADouaBila - 1][coloanaADouaBila - 1].ball = player;
                            tabla[randPrimaBila][coloanaPrimaBila].ball = 0;
                            tabla[randADouaBila][coloanaADouaBila].ball = 0
                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                    else if (lungime == 3) {
                        if ((tabla[randPrimaBila - 1][coloanaPrimaBila - 1].ball == 0) && (tabla[randADouaBila - 1][coloanaADouaBila - 1].ball == 0) && (tabla[randATreiaBila - 1][coloanaATreiaBila - 1].ball == 0)) {
                            tabla[randPrimaBila - 1][coloanaPrimaBila - 1].ball = player;
                            tabla[randADouaBila - 1][coloanaADouaBila - 1].ball = player;
                            tabla[randATreiaBila - 1][coloanaATreiaBila - 1].ball = player;
                            tabla[randPrimaBila][coloanaPrimaBila].ball = 0;
                            tabla[randADouaBila][coloanaADouaBila].ball = 0
                            tabla[randATreiaBila][coloanaATreiaBila].ball = 0;
                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                }
                else if (j == jmax + 1) {
                    if (lungime == 2) {
                        if ((tabla[randPrimaBila - 1][coloanaPrimaBila + 1].ball == 0) && (tabla[randADouaBila - 1][coloanaADouaBila + 1].ball == 0)) {
                            tabla[randPrimaBila - 1][coloanaPrimaBila + 1].ball = player;
                            tabla[randADouaBila - 1][coloanaADouaBila + 1].ball = player;
                            tabla[randPrimaBila][coloanaPrimaBila].ball = 0;
                            tabla[randADouaBila][coloanaADouaBila].ball = 0
                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                    else if (lungime == 3) {
                        if ((tabla[randPrimaBila - 1][coloanaPrimaBila + 1].ball == 0) && (tabla[randADouaBila - 1][coloanaADouaBila + 1].ball == 0) && (tabla[randATreiaBila - 1][coloanaATreiaBila + 1].ball == 0)) {
                            tabla[randPrimaBila - 1][coloanaPrimaBila + 1].ball = player;
                            tabla[randADouaBila - 1][coloanaADouaBila + 1].ball = player;
                            tabla[randATreiaBila - 1][coloanaATreiaBila + 1].ball = player;
                            tabla[randPrimaBila][coloanaPrimaBila].ball = 0;
                            tabla[randADouaBila][coloanaADouaBila].ball = 0
                            tabla[randATreiaBila][coloanaATreiaBila].ball = 0;
                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                }
                else {
                    actiuni = 0;
                }
            }
            else if (i == celMaiMareRandSelectat + 1) {
                if (j == jmin - 1) {
                    if (lungime == 2) {
                        if ((tabla[randPrimaBila + 1][coloanaPrimaBila - 1].ball == 0) && (tabla[randADouaBila + 1][coloanaADouaBila - 1].ball == 0)) {
                            tabla[randPrimaBila + 1][coloanaPrimaBila - 1].ball = player;
                            tabla[randADouaBila + 1][coloanaADouaBila - 1].ball = player;
                            tabla[randPrimaBila][coloanaPrimaBila].ball = 0;
                            tabla[randADouaBila][coloanaADouaBila].ball = 0
                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                    else if (lungime == 3) {
                        if ((tabla[randPrimaBila + 1][coloanaPrimaBila - 1].ball == 0) && (tabla[randADouaBila + 1][coloanaADouaBila - 1].ball == 0) && (tabla[randATreiaBila + 1][coloanaATreiaBila - 1].ball == 0)) {
                            tabla[randPrimaBila + 1][coloanaPrimaBila - 1].ball = player;
                            tabla[randADouaBila + 1][coloanaADouaBila - 1].ball = player;
                            tabla[randATreiaBila + 1][coloanaATreiaBila - 1].ball = player;
                            tabla[randPrimaBila][coloanaPrimaBila].ball = 0;
                            tabla[randADouaBila][coloanaADouaBila].ball = 0
                            tabla[randATreiaBila][coloanaATreiaBila].ball = 0;
                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                }
                else if (j == jmax + 1) {
                    if (lungime == 2) {
                        if ((tabla[randPrimaBila + 1][coloanaPrimaBila + 1].ball == 0) && (tabla[randADouaBila + 1][coloanaADouaBila + 1].ball == 0)) {
                            tabla[randPrimaBila + 1][coloanaPrimaBila + 1].ball = player;
                            tabla[randADouaBila + 1][coloanaADouaBila + 1].ball = player;
                            tabla[randPrimaBila][coloanaPrimaBila].ball = 0;
                            tabla[randADouaBila][coloanaADouaBila].ball = 0
                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                    else if (lungime == 3) {
                        if ((tabla[randPrimaBila + 1][coloanaPrimaBila + 1].ball == 0) && (tabla[randADouaBila + 1][coloanaADouaBila + 1].ball == 0) && (tabla[randATreiaBila + 1][coloanaATreiaBila + 1].ball == 0)) {
                            tabla[randPrimaBila + 1][coloanaPrimaBila + 1].ball = player;
                            tabla[randADouaBila + 1][coloanaADouaBila + 1].ball = player;
                            tabla[randATreiaBila + 1][coloanaATreiaBila + 1].ball = player;
                            tabla[randPrimaBila][coloanaPrimaBila].ball = 0;
                            tabla[randADouaBila][coloanaADouaBila].ball = 0
                            tabla[randATreiaBila][coloanaATreiaBila].ball = 0;
                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                }
                else {
                    actiuni = 0;
                }
            }
            else if (i == celMaiMareRandSelectat) {
                if (j == jmin - 2) {
                    if (tabla[celMaiMareRandSelectat][jmin - 2].ball == 0) {
                        tabla[celMaiMareRandSelectat][jmin - 2].ball = player;
                        tabla[celMaiMareRandSelectat][jmax].ball = 0;
                        actiuni = 0;
                        aux = player;
                        player = playerWaiting;
                        playerWaiting = aux;
                    }
                    else if (tabla[celMaiMareRandSelectat][jmin - 2].ball == playerWaiting) {
                        canPush = true;
                        index = 2;
                        while ((jmin - (index + 2) >= 1) && (tabla[celMaiMareRandSelectat][jmin - (index + 2)].ball != 0 && tabla[celMaiMareRandSelectat][jmin - (index + 2)].ball != 3)) {
                            index = index + 2;
                            if (tabla[celMaiMareRandSelectat][jmin - index].ball == player) {
                                canPush = false;
                                break;
                            }
                        }
                        if (index / 2 >= lungime) {
                            canPush = false;
                        }
                        if (canPush) {
                            tabla[celMaiMareRandSelectat][jmin - 2].ball = player;
                            tabla[celMaiMareRandSelectat][jmax].ball = 0;
                            if ((jmin - (index + 2) >= 1) && (tabla[celMaiMareRandSelectat][jmin - index - 2].ball == 0)) {
                                tabla[celMaiMareRandSelectat][jmin - index - 2].ball = playerWaiting;
                            }
                            else {
                                if (player == 2) {
                                    scorePlayerBlack++;
                                }
                                else {
                                    scorePlayerWhite++;
                                }
                            }
                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                }
                else if (j == jmax + 2) {
                    if (tabla[celMaiMareRandSelectat][jmax + 2].ball == 0) {
                        tabla[celMaiMareRandSelectat][jmax + 2].ball = player;
                        tabla[celMaiMareRandSelectat][jmin].ball = 0;
                        actiuni = 0;
                        aux = player;
                        player = playerWaiting;
                        playerWaiting = aux;
                    }
                    else if (tabla[celMaiMareRandSelectat][jmax + 2].ball == playerWaiting) {
                        canPush = true;
                        index = 2;
                        while ((jmax + index + 2 <= 17) && (tabla[celMaiMareRandSelectat][jmax + (index + 2)].ball != 0 && tabla[celMaiMareRandSelectat][jmax + (index + 2)].ball != 3)) {
                            index = index + 2;
                            if (tabla[celMaiMareRandSelectat][jmax + index].ball == player) {
                                canPush = false;
                                break;
                            }
                        }
                        if (index / 2 >= lungime) {
                            canPush = false;
                        }
                        if (canPush) {
                            tabla[celMaiMareRandSelectat][jmax + 2].ball = player;
                            tabla[celMaiMareRandSelectat][jmin].ball = 0;
                            if ((jmax + index + 2 <= 17) && (tabla[celMaiMareRandSelectat][jmax + index + 2].ball == 0)) {
                                tabla[celMaiMareRandSelectat][jmax + index + 2].ball = playerWaiting;
                            }
                            else {
                                if (player == 2) {
                                    scorePlayerBlack++;

                                }
                                else {
                                    scorePlayerWhite++;

                                }
                            }
                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                }
            }
            else {
                actiuni = 0;
            }
        }
        else if (typeOfThreeBallGroup == 2) {
            if (i == celMaiMicRandSelectat - 1) {
                if (j == jmax + 1) {
                    if (tabla[celMaiMicRandSelectat - 1][jmax + 1].ball == 0) {
                        tabla[celMaiMicRandSelectat - 1][jmax + 1].ball = player;
                        tabla[celMaiMareRandSelectat][jmin].ball = 0;
                        actiuni = 0;
                        aux = player;
                        player = playerWaiting;
                        playerWaiting = aux;
                    }
                    else if (tabla[celMaiMicRandSelectat - 1][jmax + 1].ball == playerWaiting) {
                        canPush = true;
                        index = 1;
                        while (tabla[celMaiMicRandSelectat - (index + 1)][jmax + (index + 1)].ball != 0 && tabla[celMaiMicRandSelectat - (index + 1)][jmax + (index + 1)].ball != 3) {
                            index++;
                            if (tabla[celMaiMicRandSelectat - index][jmax + index].ball == player) {
                                canPush = false;
                                break;
                            }
                        }
                        if (index >= lungime) {
                            canPush = false;
                        }
                        if (canPush) {
                            tabla[celMaiMicRandSelectat - 1][jmax + 1].ball = player;
                            tabla[celMaiMareRandSelectat][jmin].ball = 0;
                            if (tabla[celMaiMicRandSelectat - index - 1][jmax + index + 1].ball == 0) {
                                tabla[celMaiMicRandSelectat - index - 1][jmax + index + 1].ball = playerWaiting;

                            }
                            else {
                                if (player == 2) {
                                    scorePlayerBlack++;

                                }
                                else {
                                    scorePlayerWhite++;

                                }
                            }
                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                }
                else if (j == jmax - 1) {
                    if (lungime == 2) {
                        if ((tabla[randPrimaBila - 1][coloanaPrimaBila - 1].ball == 0) && (tabla[randADouaBila - 1][coloanaADouaBila - 1].ball == 0)) {
                            tabla[randPrimaBila - 1][coloanaPrimaBila - 1].ball = player;
                            tabla[randADouaBila - 1][coloanaADouaBila - 1].ball = player;

                            tabla[randPrimaBila][coloanaPrimaBila].ball = 0;
                            tabla[randADouaBila][coloanaADouaBila].ball = 0;


                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                    else if (lungime == 3) {
                        if ((tabla[randPrimaBila - 1][coloanaPrimaBila - 1].ball == 0) && (tabla[randADouaBila - 1][coloanaADouaBila - 1].ball == 0) && (tabla[randATreiaBila - 1][coloanaATreiaBila - 1].ball == 0)) {
                            tabla[randPrimaBila - 1][coloanaPrimaBila - 1].ball = player;
                            tabla[randADouaBila - 1][coloanaADouaBila - 1].ball = player;
                            tabla[randATreiaBila - 1][coloanaATreiaBila - 1].ball = player;

                            tabla[randPrimaBila][coloanaPrimaBila].ball = 0;
                            tabla[randADouaBila][coloanaADouaBila].ball = 0;
                            tabla[randATreiaBila][coloanaATreiaBila].ball = 0;
                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                }
                else {
                    actiuni = 0;
                }
            }
            else if (i == celMaiMicRandSelectat) {
                if (j == jmax + 2) {
                    if (lungime == 2) {
                        if ((tabla[randPrimaBila][coloanaPrimaBila + 2].ball == 0) && (tabla[randADouaBila][coloanaADouaBila + 2].ball == 0)) {
                            tabla[randPrimaBila][coloanaPrimaBila + 2].ball = player;
                            tabla[randADouaBila][coloanaADouaBila + 2].ball = player;
                            tabla[randPrimaBila][coloanaPrimaBila].ball = 0;
                            tabla[randADouaBila][coloanaADouaBila].ball = 0;
                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                    else if (lungime == 3) {
                        if ((tabla[randPrimaBila][coloanaPrimaBila + 2].ball == 0) && (tabla[randADouaBila][coloanaADouaBila + 2].ball == 0) && (tabla[randATreiaBila][coloanaATreiaBila + 2].ball == 0)) {
                            tabla[randPrimaBila][coloanaPrimaBila + 2].ball = player;
                            tabla[randADouaBila][coloanaADouaBila + 2].ball = player;
                            tabla[randATreiaBila][coloanaATreiaBila + 2].ball = player;
                            tabla[randPrimaBila][coloanaPrimaBila].ball = 0;
                            tabla[randADouaBila][coloanaADouaBila].ball = 0;
                            tabla[randATreiaBila][coloanaATreiaBila].ball = 0;
                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                }
                else {
                    actiuni = 0;
                }
            }
            else if (i == celMaiMareRandSelectat + 1) {
                if (j == jmin - 1) {
                    if (tabla[celMaiMareRandSelectat + 1][jmin - 1].ball == 0) {
                        tabla[celMaiMareRandSelectat + 1][jmin - 1].ball = player;
                        tabla[celMaiMicRandSelectat][jmax].ball = 0;
                        actiuni = 0;
                        aux = player;
                        player = playerWaiting;
                        playerWaiting = aux;
                    }
                    else if (tabla[celMaiMareRandSelectat + 1][jmin - 1].ball == playerWaiting) {
                        canPush = true;
                        index = 1;
                        while (tabla[celMaiMareRandSelectat + (index + 1)][jmin - (index + 1)].ball != 0 && tabla[celMaiMareRandSelectat + (index + 1)][jmin - (index + 1)].ball != 3) {
                            index++;
                            if (tabla[celMaiMareRandSelectat + index][jmin - index].ball == player) {
                                canPush = false;
                                break;
                            }
                        }
                        if (index >= lungime) {
                            canPush = false;
                        }
                        if (canPush) {
                            tabla[celMaiMareRandSelectat + 1][jmin - 1].ball = player;
                            tabla[celMaiMicRandSelectat][jmax].ball = 0;
                            if (tabla[celMaiMareRandSelectat + index + 1][jmin - index - 1].ball == 0) {
                                tabla[celMaiMareRandSelectat + index + 1][jmin - index - 1].ball = playerWaiting;
                            }
                            else {
                                if (player == 2) {
                                    scorePlayerBlack++;

                                }
                                else {
                                    scorePlayerWhite++;

                                }
                            }
                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                }
                else if (j == jmin + 1) {
                    if (lungime == 2) {
                        if ((tabla[randPrimaBila + 1][coloanaPrimaBila + 1].ball == 0) && (tabla[randADouaBila + 1][coloanaADouaBila + 1].ball == 0)) {
                            tabla[randPrimaBila + 1][coloanaPrimaBila + 1].ball = player;
                            tabla[randADouaBila + 1][coloanaADouaBila + 1].ball = player;
                            tabla[randPrimaBila][coloanaPrimaBila].ball = 0;
                            tabla[randADouaBila][coloanaADouaBila].ball = 0;
                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                    else if (lungime == 3) {
                        if ((tabla[randPrimaBila + 1][coloanaPrimaBila + 1].ball == 0) && (tabla[randADouaBila + 1][coloanaADouaBila + 1].ball == 0) && (tabla[randATreiaBila + 1][coloanaATreiaBila + 1].ball == 0)) {
                            tabla[randPrimaBila + 1][coloanaPrimaBila + 1].ball = player;
                            tabla[randADouaBila + 1][coloanaADouaBila + 1].ball = player;
                            tabla[randATreiaBila + 1][coloanaATreiaBila + 1].ball = player;
                            tabla[randPrimaBila][coloanaPrimaBila].ball = 0;
                            tabla[randADouaBila][coloanaADouaBila].ball = 0;
                            tabla[randATreiaBila][coloanaATreiaBila].ball = 0;
                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                }
                else {
                    actiuni = 0;
                }
            }
            else if (i == celMaiMareRandSelectat) {
                if (j == jmin - 2) {
                    if (lungime == 2) {
                        if ((tabla[randPrimaBila][coloanaPrimaBila - 2].ball == 0) && (tabla[randADouaBila][coloanaADouaBila - 2].ball == 0)) {
                            tabla[randPrimaBila][coloanaPrimaBila - 2].ball = player;
                            tabla[randADouaBila][coloanaADouaBila - 2].ball = player;
                            tabla[randPrimaBila][coloanaPrimaBila].ball = 0;
                            tabla[randADouaBila][coloanaADouaBila].ball = 0;
                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                    else if (lungime == 3) {
                        if ((tabla[randPrimaBila][coloanaPrimaBila - 2].ball == 0) && (tabla[randADouaBila][coloanaADouaBila - 2].ball == 0) && (tabla[randATreiaBila][coloanaATreiaBila - 2].ball == 0)) {
                            tabla[randPrimaBila][coloanaPrimaBila - 2].ball = player;
                            tabla[randADouaBila][coloanaADouaBila - 2].ball = player;
                            tabla[randATreiaBila][coloanaATreiaBila - 2].ball = player;
                            tabla[randPrimaBila][coloanaPrimaBila].ball = 0;
                            tabla[randADouaBila][coloanaADouaBila].ball = 0;
                            tabla[randATreiaBila][coloanaATreiaBila].ball = 0;
                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                }
                else {
                    actiuni = 0;
                }
            }
            else {
                actiuni = 0;
            }
        }
        else if (typeOfThreeBallGroup == 3) {
            if (i == celMaiMicRandSelectat - 1) {
                if (j == jmin - 1) {
                    if (tabla[i][j].ball == 0) {
                        tabla[i][j].ball = player;
                        tabla[celMaiMareRandSelectat][jmax].ball = 0;
                        actiuni = 0;
                        aux = player;
                        player = playerWaiting;
                        playerWaiting = aux;
                    }
                    else if (tabla[i][j].ball == playerWaiting) {
                        canPush = true;
                        index = 1;
                        while (tabla[celMaiMicRandSelectat - (index + 1)][jmin - (index + 1)].ball != 0 && tabla[celMaiMicRandSelectat - (index + 1)][jmin - (index + 1)].ball != 3) {
                            index++;
                            if (tabla[celMaiMicRandSelectat - index][jmin - index].ball == player) {
                                canPush = false;
                                break;
                            }
                        }
                        if (index >= lungime) {
                            canPush = false;
                        }
                        if (canPush) {
                            tabla[celMaiMicRandSelectat - 1][jmin - 1].ball = player;
                            tabla[celMaiMareRandSelectat][jmax].ball = 0;
                            if (tabla[celMaiMicRandSelectat - index - 1][jmin - index - 1].ball == 0) {
                                tabla[celMaiMicRandSelectat - index - 1][jmin - index - 1].ball = playerWaiting;
                            }
                            else {
                                if (player == 2) {
                                    scorePlayerBlack++;

                                }
                                else {
                                    scorePlayerWhite++;

                                }
                            }
                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                }
                else if (j == jmin + 1) {
                    if (lungime == 2) {
                        if ((tabla[randPrimaBila - 1][coloanaPrimaBila + 1].ball == 0) && (tabla[randADouaBila - 1][coloanaADouaBila + 1].ball == 0)) {
                            tabla[randPrimaBila - 1][coloanaPrimaBila + 1].ball = player;
                            tabla[randADouaBila - 1][coloanaADouaBila + 1].ball = player;
                            tabla[randPrimaBila][coloanaPrimaBila].ball = 0;
                            tabla[randADouaBila][coloanaADouaBila].ball = 0;
                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                    else if (lungime == 3) {
                        if ((tabla[randPrimaBila - 1][coloanaPrimaBila + 1].ball == 0) && (tabla[randADouaBila - 1][coloanaADouaBila + 1].ball == 0) && (tabla[randATreiaBila - 1][coloanaATreiaBila + 1].ball == 0)) {
                            tabla[randPrimaBila - 1][coloanaPrimaBila + 1].ball = player;
                            tabla[randADouaBila - 1][coloanaADouaBila + 1].ball = player;
                            tabla[randATreiaBila - 1][coloanaATreiaBila + 1].ball = player;
                            tabla[randPrimaBila][coloanaPrimaBila].ball = 0;
                            tabla[randADouaBila][coloanaADouaBila].ball = 0;
                            tabla[randATreiaBila][coloanaATreiaBila].ball = 0;
                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                }
                else {
                    actiuni = 0;
                }
            }
            else if (i == celMaiMicRandSelectat) {
                if (j == jmin - 2) {
                    if (lungime == 2) {
                        if ((tabla[randPrimaBila][coloanaPrimaBila - 2].ball == 0) && (tabla[randADouaBila][coloanaADouaBila - 2].ball == 0)) {
                            tabla[randPrimaBila][coloanaPrimaBila - 2].ball = player;
                            tabla[randADouaBila][coloanaADouaBila - 2].ball = player;
                            tabla[randPrimaBila][coloanaPrimaBila].ball = 0;
                            tabla[randADouaBila][coloanaADouaBila].ball = 0;
                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                    else if (lungime == 3) {
                        if ((tabla[randPrimaBila][coloanaPrimaBila - 2].ball == 0) && (tabla[randADouaBila][coloanaADouaBila - 2].ball == 0) && (tabla[randATreiaBila][coloanaATreiaBila - 2].ball == 0)) {
                            tabla[randPrimaBila][coloanaPrimaBila - 2].ball = player;
                            tabla[randADouaBila][coloanaADouaBila - 2].ball = player;
                            tabla[randATreiaBila][coloanaATreiaBila - 2].ball = player;
                            tabla[randPrimaBila][coloanaPrimaBila].ball = 0;
                            tabla[randADouaBila][coloanaADouaBila].ball = 0;
                            tabla[randATreiaBila][coloanaATreiaBila].ball = 0;
                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                }
                else {
                    actiuni = 0;
                }
            }
            else if (i == celMaiMareRandSelectat + 1) {
                if (j == jmax + 1) {
                    if (tabla[celMaiMareRandSelectat + 1][jmax + 1].ball == 0) {
                        tabla[celMaiMareRandSelectat + 1][jmax + 1].ball = player;
                        tabla[celMaiMicRandSelectat][jmin].ball = 0;
                        actiuni = 0;
                        aux = player;
                        player = playerWaiting;
                        playerWaiting = aux;
                    }
                    else if (tabla[celMaiMareRandSelectat + 1][jmax + 1].ball == playerWaiting) {
                        canPush = true;
                        index = 1;
                        while (tabla[celMaiMareRandSelectat + (index + 1)][jmax + (index + 1)].ball != 0 && tabla[celMaiMareRandSelectat + (index + 1)][jmax + (index + 1)].ball != 3) {
                            index++;
                            if (tabla[celMaiMareRandSelectat + index][jmax + index].ball == player) {
                                canPush = false;
                                break;
                            }
                        }
                        if (index >= lungime) {
                            canPush = false;
                        }
                        if (canPush) {
                            tabla[celMaiMareRandSelectat + 1][jmax + 1].ball = player;
                            tabla[celMaiMicRandSelectat][jmin].ball = 0;
                            if (tabla[celMaiMareRandSelectat + index + 1][jmax + index + 1].ball == 0) {
                                tabla[celMaiMareRandSelectat + index + 1][jmax + index + 1].ball = playerWaiting;
                            }
                            else {
                                if (player == 2) {
                                    scorePlayerBlack++;

                                }
                                else {
                                    scorePlayerWhite++;

                                }
                            }
                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                }
                else if (j == jmax - 1) {
                    if (lungime == 2) {
                        if ((tabla[randPrimaBila + 1][coloanaPrimaBila - 1].ball == 0) && (tabla[randADouaBila + 1][coloanaADouaBila - 1].ball == 0)) {
                            tabla[randPrimaBila + 1][coloanaPrimaBila - 1].ball = player;
                            tabla[randADouaBila + 1][coloanaADouaBila - 1].ball = player;
                            tabla[randPrimaBila][coloanaPrimaBila].ball = 0;
                            tabla[randADouaBila][coloanaADouaBila].ball = 0;
                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                    else if (lungime == 3) {
                        if ((tabla[randPrimaBila + 1][coloanaPrimaBila - 1].ball == 0) && (tabla[randADouaBila + 1][coloanaADouaBila - 1].ball == 0) && (tabla[randATreiaBila + 1][coloanaATreiaBila - 1].ball == 0)) {
                            tabla[randPrimaBila + 1][coloanaPrimaBila - 1].ball = player;
                            tabla[randADouaBila + 1][coloanaADouaBila - 1].ball = player;
                            tabla[randATreiaBila + 1][coloanaATreiaBila - 1].ball = player;
                            tabla[randPrimaBila][coloanaPrimaBila].ball = 0;
                            tabla[randADouaBila][coloanaADouaBila].ball = 0;
                            tabla[randATreiaBila][coloanaATreiaBila].ball = 0;
                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                }
                else {
                    actiuni = 0;
                }
            }
            else if (i == celMaiMareRandSelectat) {
                if (j == jmax + 2) {
                    if (lungime == 2) {
                        if ((tabla[randPrimaBila][coloanaPrimaBila + 2].ball == 0) && (tabla[randADouaBila][coloanaADouaBila + 2].ball == 0)) {
                            tabla[randPrimaBila][coloanaPrimaBila + 2].ball = player;
                            tabla[randADouaBila][coloanaADouaBila + 2].ball = player;
                            tabla[randPrimaBila][coloanaPrimaBila].ball = 0;
                            tabla[randADouaBila][coloanaADouaBila].ball = 0;
                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                    else if (lungime == 3) {
                        if ((tabla[randPrimaBila][coloanaPrimaBila + 2].ball == 0) && (tabla[randADouaBila][coloanaADouaBila + 2].ball == 0) && (tabla[randATreiaBila][coloanaATreiaBila + 2].ball == 0)) {
                            tabla[randPrimaBila][coloanaPrimaBila + 2].ball = player;
                            tabla[randADouaBila][coloanaADouaBila + 2].ball = player;
                            tabla[randATreiaBila][coloanaATreiaBila + 2].ball = player;
                            tabla[randPrimaBila][coloanaPrimaBila].ball = 0;
                            tabla[randADouaBila][coloanaADouaBila].ball = 0;
                            tabla[randATreiaBila][coloanaATreiaBila].ball = 0;
                            actiuni = 0;
                            aux = player;
                            player = playerWaiting;
                            playerWaiting = aux;
                        }
                    }
                }
                else {
                    actiuni = 0;
                }
            }
            else {
                actiuni = 0;
            }
        }
    }
}
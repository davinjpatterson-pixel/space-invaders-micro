input.onButtonPressed(Button.A, function () {
    if (x > 0) {
        x += -1
    }
})
function shoot () {
    if (shootcd < 0) {
        shootcd = 10
        bullety = 4
        bulletx = x
    }
}
input.onButtonPressed(Button.AB, function () {
    shoot()
})
input.onButtonPressed(Button.B, function () {
    if (x < 4) {
        x += 1
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    if (paused) {
        paused = false
    } else {
        paused = true
    }
})
let killed = 0
let downcd = 0
let paused = false
let bulletx = 0
let bullety = 0
let shootcd = 0
let x = 0
x = 0
shootcd = 0
bullety = -100
let alienx = -100
let alieny = 0
bulletx = -100
let spawncd = 10
paused = false
basic.forever(function () {
    if (!(paused)) {
        basic.clearScreen()
        shootcd += -1
        spawncd += -1
        downcd += -1
        led.plot(x, 4)
        led.plot(bulletx, bullety)
        led.plot(alienx, alieny)
        bullety += -1
        if (bullety == -1) {
            bullety = -100
            bulletx = -100
        }
        if (spawncd < 0 && alienx == -100) {
            spawncd = 10
            downcd = 50
            alienx = randint(0, 4)
            alieny = 0
        } else if (spawncd < 0) {
            spawncd = 10
            alienx += randint(-1, 1)
            if (alienx == -1) {
                alienx += 1
            }
            if (alienx == 5) {
                alienx += -1
            }
        }
        if (downcd < 0) {
            downcd = 50
            alieny += 1
            if (alieny == 4) {
                game.setScore(killed)
                game.gameOver()
            }
        }
        if (bulletx == alienx && bullety == alieny) {
            killed += 1
            alienx = -100
        }
        basic.pause(50)
    } else {
        basic.showNumber(killed)
    }
})

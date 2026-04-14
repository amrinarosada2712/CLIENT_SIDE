class Player {
    constructor(gameOverCallback) {
        this.pos = {
            x: 1,
            y: 1
        }

        this.oldPos = { ...this.pos }
        this.gameOverCallback = gameOverCallback

        this.heart = 3
        this.tntCount = 0
        this.iceCount = 0
        this.wallCrackCount = 0

        this.maxHeart = 3
        this.isFreeze = false
        this.isTnt = false

        this.heartEl = document.getElementById('heart')

        this.assets = {
            left: './assets/char_left.png',
            right: './assets/char_right.png',
            up: './assets/char_up.png',
            down: './assets/char_down.png',
            bomb: './assets/bomb.png',
            explode: './assets/explode.png',
            ice: './assets/ice.png',
            tnt: './assets/tnt.png',
            heart: './assets/heart.png',
        }

        this.listen()
    }

    listen() {
        document.addEventListener('keydown', (e) => {
            if (game.isPause) return false
            if (this.isFreeze) return false

            switch (e.key) {
                case 'a':
                    this.left()
                    game.dog.run()
                    break;
                case 's':
                    this.down()
                    game.dog.run()
                    break;
                case 'd':
                    this.right()
                    game.dog.run()
                    break;
                case 'w':
                    this.up()
                    game.dog.run()
                    break;
                case 'ArrowLeft':
                    this.left()
                    game.dog.run()
                    break;
                case 'ArrowDown':
                    this.down()
                    game.dog.run()
                    break;
                case 'ArrowRight':
                    this.right()
                    game.dog.run()
                    break;
                case 'ArrowUp':
                    this.up()
                    game.dog.run()
                    break;
                case ' ':
                    this.placeBomb()
                    break;
            }
        })
    }

    render() {
        if (this.element === undefined) {
            this.element = document.createElement('img')
            this.element.src = this.assets.down
            this.element.classList.add('avatar')
        }
        const step = game.getAsPlayer(this.pos.x, this.pos.y)
        if (step) {
            step?.appendChild(this.element)
        } else {
            this.pos = { ...this.oldPos }
        }
        this.oldPos = { ...this.pos }
    }

    left() {
        if (!this.element) return false
        this.element.src = this.assets.left
        this.pos.x -= 1
        this.render()
    }

    right() {
        if (!this.element) return false
        this.element.src = this.assets.right
        this.pos.x += 1
        this.render()
    }

    down() {
        if (!this.element) return false
        this.element.src = this.assets.down
        this.pos.y += 1
        this.render()
    }

    up() {
        if (!this.element) return false
        this.element.src = this.assets.up
        this.pos.y -= 1
        this.render()
    }

    renderHeart() {
        this.heartEl.innerHTML = ''
        for (let i = 0; i < this.maxHeart; i++) {
            if (i < this.heart) {
                this.heartEl.innerHTML += '❤️'
            } else {
                this.heartEl.innerHTML += `<span style="opacity: 0.4;">❤️</span>`
            }
        }
    }

    renderItemCount() {
        const iceCount = document.getElementById('ice-count')
        iceCount.innerHTML = this.iceCount

        const tntCount = document.getElementById('tnt-count')
        tntCount.innerHTML = this.tntCount

        const wallCrackCount = document.getElementById('wall-crack-count')
        wallCrackCount.innerHTML = this.wallCrackCount
    }

    increaseTnt() {
        this.tntCount += 1
        this.renderItemCount()
    }

    increaseIce() {
        this.iceCount += 1
        this.renderItemCount()
    }

    increaseWallCrack() {
        this.wallCrackCount += 1
        this.renderItemCount()
    }

    decreaseHeart() {
        this.heart -= 1
        this.renderHeart()

        if (this.heart <= 0) {
            this.gameOverCallback()
        }

        this.element.classList.add('decrease-heart')
        setTimeout(() => {
            this.element.classList.remove('decrease-heart')
        }, 2000);
    }

    placeBomb() {
        const bombEl = document.createElement('img')
        bombEl.src = this.assets.bomb
        bombEl.classList.add('bomb')
        const bombX = this.pos.x
        const bombY = this.pos.y
        game.get(bombX, bombY)?.appendChild(bombEl)

        const doubleDamage = this.isTnt
        this.isTnt = false
        setTimeout(() => {
            this.explode(bombEl, bombX, bombY, doubleDamage)
        }, 5000);
    }

    explode(bomb, x, y, isDoubleDamage) {
        bomb.remove()

        this.createExplode(x, y)
        this.createExplode(x + 1, y)
        this.createExplode(x - 1, y)
        this.createExplode(x, y + 1)
        this.createExplode(x, y - 1)
        if (isDoubleDamage) {
            this.createExplode(x + 2, y)
            this.createExplode(x - 2, y)
            this.createExplode(x, y + 2)
            this.createExplode(x, y - 2)
        }
    }

    crackWall(el) {
        const wall = el.querySelector('.wall')
        if (!wall) return false

        this.increaseWallCrack()
        wall.remove()
    }

    createExplode(x, y) {
        const step = game.get(x, y)
        if (!step) return false

        if (x == this.pos.x && y == this.pos.y) this.decreaseHeart()

        const el = document.createElement('img')
        el.src = this.assets.explode
        el.classList.add('explode')
        step.appendChild(el)

        this.crackWall(step, x, y)

        setTimeout(() => {
            el.remove()
        }, 200);

    }

    getIce(item) {
        this.isFreeze = true
        this.increaseIce()
        const effect = document.createElement('img')
        effect.src = this.assets.ice
        effect.classList.add('ice-effect')
        game.get(this.pos.x, this.pos.y)?.appendChild(effect)

        item.classList.add('gone')
        setTimeout(() => {
            item.remove()
        }, 300);

        setTimeout(() => {
            effect.remove()
            this.isFreeze = false
        }, 5000);
    }

    getTnt(item) {
        item.classList.add('gone')
        setTimeout(() => {
            item.remove()
        }, 300);
        this.increaseTnt()
        this.isTnt = true
    }

    getHeart(item) {
        item.classList.add('gone')
        setTimeout(() => {
            item.remove()
        }, 300);

        this.decreaseHeart()
    }
}
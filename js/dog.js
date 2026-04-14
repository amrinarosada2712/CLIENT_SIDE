class Dog {
    constructor() {
        this.dogs = []
        this.assets = {
            up: './assets/dog_up.png',
            down: './assets/dog_down.png',
            left: './assets/dog_left.png',
            right: './assets/dog_right.png',
        }
    }

    generate(total) {
        while (this.dogs.length < total) {
            const x = Math.floor((Math.random() * 3)) + 7
            const y = Math.floor((Math.random() * 3)) + 5

            this.create(x, y)
        }
    }

    run() {
        return
        this.dogs.forEach(dog => {
            let y = parseInt(dog.dataset.y)
            let x = parseInt(dog.dataset.x)

            const playerX = game.player.pos.x
            const playerY = game.player.pos.y

            if (x > playerX) {
                x -= 1
            }
            if (x < playerX) {
                x += 1
            }
            if (y > playerY) {
                y -= 1
            }
            if (y < playerY) {
                y += 1
            }

            const step = game.getAsDog(x, y)
            if (!step) return false

            dog.dataset.x = x
            dog.dataset.y = y
            step.appendChild(dog)
        });
    }

    create(x, y) {
        const el = document.createElement('img')
        el.src = this.assets.down
        el.classList.add('dog')
        el.dataset.y = y
        el.dataset.x = x

        const step = game.get(x, y)
        if (!step) return false
        if (step.children.length !== 0) return false
        this.dogs.push(el)
        step.appendChild(el)
        return true
    }
}
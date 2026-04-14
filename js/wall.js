class Wall {
    constructor() {
        this.walls = []
        this.wallAssets = './assets/wall.png'
    }

    generate() {
        const totalWall = Math.floor(Math.random() * 10) + 20

        for (let i = 0; i < totalWall; i++) {
            const x = Math.floor((Math.random() * 8)) + 2
            const y = Math.floor((Math.random() * 6)) + 2
            this.create(x, y)
        }
    }

    create(x, y) {
        const wall = document.createElement('img')
        const item = new Item()
        wall.classList.add('wall')
        wall.src = this.wallAssets

        const step = game.get(x, y)
        if (!step) return false

        if (step.children.length !== 0) return false

        this.walls.push(wall)
        step.appendChild(wall)
        step.appendChild(item.create())
        return true
    }
}
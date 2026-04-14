class Game {
    constructor() {
        this.instructionEl = document.getElementById('instruction')
        this.playButton = document.getElementById('play-button')
        this.welcomeEl = document.getElementById('welcome')
        this.gameContainerEl = document.getElementById('game-container')
        this.usernameEl = document.getElementById('username')
        this.pauseEl = document.getElementById('pause')
        this.isPause = false

        this.timer = new Timer()
        this.player = new Player(this.gameOver.bind(this))
        this.wall = new Wall()
        this.dog = new Dog()
    }

    play(e) {
        e.preventDefault()
        this.gameContainerEl.classList.remove('hidden')
        this.welcomeEl.classList.add('hidden')

        this.username = e.target.username.value
        let totalDog = 0
        switch (e.target.level.value) {
            case 'easy':
                totalDog = 1
                break;
            case 'medium':
                totalDog = 2
                break;
            case 'hard':
                totalDog = 3
                break;
        }


        this.renderSidebar()
        this.wall.generate()
        this.dog.generate(totalDog)
        this.player.render()
        this.timer.start()
        this.listen()
    }

    renderSidebar() {
        this.usernameEl.innerHTML = this.username
        this.player.renderHeart()
        this.player.renderItemCount()
    }

    disablePlayButton(e) {
        const username = e.target.value
        if (!username) { this.playButton.disabled = true } else { this.playButton.disabled = false }
    }

    instruction() {
        this.instructionEl.classList.toggle('hidden')
    }

    get(x, y) {
        const step = document.getElementById(`${x}${y}`)
        if (!step) return undefined
        if (step.classList.contains('block')) return undefined
        return step
    }

    getAsDog(x, y) {
        const step = document.getElementById(`${x}${y}`)
        if (!step) return undefined
        if (step.classList.contains('block')) return undefined
        if (step.children.item(0)?.classList.contains('wall')) return undefined
        return step
    }

    getAsPlayer(x, y) {
        const step = document.getElementById(`${x}${y}`)
        if (!step) return false
        if (step.classList.contains('block')) return false
        if (step.children.item(0)?.classList.contains('wall')) return false

        const item = step.querySelector('.item')
        if (item) {
            switch (item.dataset.type) {
                case 'ice':
                    this.player.getIce(item)
                    break;
                case 'heart':
                    this.player.getHeart(item)
                    break;
                case 'tnt':
                    this.player.getTnt(item)
                    break;
            }
        }

        return step
    }

    gameOver() {
        const el = document.getElementById('game-over')
        const usernameEl = document.getElementById('username-game-over')
        const timerEl = document.getElementById('timer-game-over')
        const wallCrackEl = document.getElementById('wall-crack-count-game-over')
        const tntEl = document.getElementById('tnt-count-game-over')
        const iceEl = document.getElementById('ice-count-game-over')

        this.pause(false)

        el.classList.remove('hidden')
        usernameEl.innerHTML = this.username
        timerEl.innerHTML = this.timer.show()
        wallCrackEl.innerHTML = this.player.wallCrackCount
        tntEl.innerHTML = this.player.tntCount
        iceEl.innerHTML = this.player.iceCount
    }

    pause(isShowEl = true) {
        if (isShowEl) this.pauseEl.classList.remove('hidden')
        this.isPause = true
        this.timer.stop()
    }

    continue() {
        this.pauseEl.classList.add('hidden')
        this.isPause = false
        this.timer.start()
    }

    listen() {
        document.addEventListener('keydown', (e) => {
            switch (e.key) {
                case 'Escape':
                    if (this.isPause) {
                        this.continue()
                    } else {
                        this.pause()
                    }
                    break;
            }
        })
    }

    reset() {
        window.location.reload()
    }

    renderLeaderboard() {
        const gameOverEl = document.getElementById('game-over')
        const el = document.getElementById('leaderboard')
        gameOverEl.classList.add('hidden')
        el.classList.remove('hidden')

        const table = el.querySelector('table')
        let content = ''

        const scores = this.getScore()
        scores.forEach(score => {
            content += `
                <tr>
                    <td>${score.username}</td>
                    <td>${score.time}</td>
                    <td>${score.wallCrackCount}</td>
                    <td>${score.tntCount}</td>
                    <td>${score.iceCount}</td>
                </tr>
            `
        });

        table.innerHTML += content
    }

    save() {
        const score = this.getScore()
        score.push({
            username: this.username,
            time: this.timer.show(),
            wallCrackCount: this.player.wallCrackCount,
            tntCount: this.player.tntCount,
            iceCount: this.player.iceCount,
        })

        window.localStorage.setItem('score', JSON.stringify(score))
        alert('Score saved successfully!')
    }

    getScore() {
        return JSON.parse(window.localStorage.getItem('score') || '[]')
    }
}

const game = new Game()
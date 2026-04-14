class Timer {
    constructor() {
        this.id = null
        this.second = 0
        this.minute = 0
        this.element = document.getElementById('timer')
    }

    show() {
        return `${this.minute.toString().padStart(2, '0')} : ${this.second.toString().padStart(2, '0')}`
    }

    async start() {
        if (this.id !== null) return false

        await this.countdown()

        this.id = setInterval(() => {
            this.second++

            if (this.second >= 60) {
                this.minute++
                this.second = 0
            }

            this.update()
        }, 1000);
    }

    update() {
        this.element.innerHTML = this.show()
    }

    stop() {
        clearInterval(this.id)
        this.id = null
    }

    async countdown() {
        const el = document.getElementById('countdown')
        el.classList.remove('hidden')
        for (let i = 3; i >= 0; i--) {
            el.innerHTML = i
            await new Promise(resolve => setTimeout(resolve, 1000))
        }
        el.classList.add('hidden')
    }
}

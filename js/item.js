class Item {
    constructor() {
        this.assets = {
            tnt: './assets/tnt.png',
            ice: './assets/ice.png',
            heart: './assets/heart.png',
        }
        this.items = ['ice', 'tnt', 'heart']
    }

    create() {
        const type = this.items[Math.floor(Math.random() * 3)]
        this.element = document.createElement('img')
        this.element.src = this.assets[type]
        this.element.dataset.type = type
        this.element.classList.add('item')
        return this.element
    }
}
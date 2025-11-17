class Animal {
    constructor(nome, idade) {
        this.nome = nome
        this.idade = idade
    }

    emitirSom() {
        document.write(`<p>O animal ${this.nome} está emitindo um som.</p>`)
    }
}

class Cachorro extends Animal {
    constructor(nome, idade) {
        super(nome, idade)
    }

    emitirSom() {
        document.write(`<p>O cachorro faz: Au Au!</p>`)
    }
}

class Gato extends Animal {
    constructor(nome, idade) {
        super(nome, idade)
    }

    emitirSom() {
        document.write(`<p>O gato faz: Miau!</p>`)
    }
}

const mario = new Cachorro("Mario, 3")
const luigi = new Gato("Luigi", 4)
mario.emitirSom()
luigi.emitirSom()
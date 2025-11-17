class Pokemon {
    constructor(nome, tipo, nivel, hp, ataque, defesa, poder) {
        this.nome = nome
        this.tipo = tipo
        this.nivel = nivel
        this.hp = hp
        this.ataque = ataque
        this.defesa = defesa
        this.poder = poder
    }

    atacar() {
        document.write(`<p>O Pokemon ${this.nome} está atacando com ${this.poder}</p>`)
    }

    exibirDetalhes() {
        document.write(`<p>Nome: ${this.nome}<br>Tipo: ${this.tipo}<br>Nível: ${this.nivel}<br>HP: ${this.hp}<br>Ataque: ${this.ataque}<br>Defesa: ${this.defesa}<br>Poder: ${this.poder}</p>`)
    }
}

const quick = new Pokemon("Quick", "Velocista", 50, 30, 1000, 80, "Velocidade")
const strong = new Pokemon("Strong", "Lutador", 50, 200, 500, 1000, "Soco")

quick.atacar()
strong.atacar()
quick.exibirDetalhes()
strong.exibirDetalhes()
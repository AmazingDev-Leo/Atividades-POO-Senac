class Livro {
    constructor(titulo, autor, preco) {
        this.titulo = titulo
        this.autor = autor
        this.preco = preco
    }

    exibirDetalhes() {
        document.write(`<p>O título é: ${this.titulo}<br>O autor é: ${this.autor.nome}<br>O preço é: R$${this.preco}</p>`)
    }
}

class Autor {
    constructor(nome, nacionalidade) {
        this.nome = nome
        this.nacionalidade = nacionalidade
    }
}

class Cliente {
    constructor(nome, livrosComprados) {
        this.nome = nome
        this.livrosComprados = livrosComprados
        this.precos = []
        this.total = 0
    }

    comprarLivros(livro) {
        this.total = 0
        this.precos.push(livro.preco)
        this.precos.forEach((precoAtual) => {
            this.total += precoAtual
        })
        document.write(`<p>O total gasto foi de: R$${this.total}</p>`)
    }
}

const autor1 = new Autor("Pessoa Aleatória 1", "Andrômeda")
const autor2 = new Autor("Pessoa Aleatória 2", "Força de Aceleração Negativa")

const livro1 = new Livro("Livro 1", autor1, 20.00)
const livro2 = new Livro("Livro 2", autor2, 10.00)

livro1.exibirDetalhes()
livro2.exibirDetalhes()

const leonardo = new Cliente("Leonardo", 0)

leonardo.comprarLivros(livro1)
leonardo.comprarLivros(livro2)
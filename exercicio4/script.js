total = 0
class Funcionario {
    constructor(nome, salarioBase) {
        this.nome = nome
        this.salarioBase = salarioBase
    }
}

class Gerente extends Funcionario {
    constructor(nome, salarioBase) {
        super(nome, salarioBase)
        this.salarioFinal = 0
    }

    calcularSalario() {
        this.salarioFinal = this.salarioBase + (this.salarioBase * 0.2)
        document.write(`<p>O salário final do gerente ${this.nome} é de: R$${this.salarioFinal}`)
    }
}

class Desenvolvedor extends Funcionario {
    constructor(nome, salarioBase) {
        super(nome, salarioBase)
        this.salarioFinal = 0
    }

    calcularSalario() {
        this.salarioFinal = this.salarioBase + (this.salarioBase * 0.1)
        document.write(`<p>O salário final do desenvolvedor ${this.nome} é de: R$${this.salarioFinal}`)
    }
}

class Departamento {
    constructor(funcionarios) {
        this.funcionarios = funcionarios
    }

    calcularTotal() {
        total = 0
        this.funcionarios.forEach((funcionario) => {
            total += funcionario.salarioFinal
        })
        document.write(`<p>O total de salários pagos no departamento é de: R$${total}</p>`)
    }

    listarTudo() {
        this.funcionarios.forEach((funcionario) => {
            document.write(`<p>Funcionário: ${funcionario.nome}</p>`)
            document.write(`<p>Salário final: R$${funcionario.salarioFinal}</p>`)
        })
    }
}

const rock = new Gerente("Rock", 1000)
const roll = new Desenvolvedor("Roll", 1000)

rock.calcularSalario()
roll.calcularSalario()

const departamento = new Departamento([rock, roll])
departamento.listarTudo()
departamento.calcularTotal()
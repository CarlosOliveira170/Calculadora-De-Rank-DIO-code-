/// rank calc
const jogadores = [
    { vitorias: 93, derrotas: 20 },
    { vitorias: 45, derrotas: 10 },
    { vitorias: 12, derrotas: 5 },
    { vitorias: 105, derrotas: 30 }
];

function calcularRankeadas(vitorias, derrotas) {
    const saldoVitorias = vitorias - derrotas
    let nivel

    if (vitorias < 10) {
        nivel = "Ferro"
    } else if (vitorias >= 10 && vitorias <= 20) {
        nivel = "Bronze"
    } else if (vitorias >= 21 && vitorias <= 50) {
        nivel = "Prata"
    } else if (vitorias >= 51 && vitorias <= 80) {
        nivel = "Ouro"
    } else if (vitorias >= 81 && vitorias <= 90) {
        nivel = "Diamante"
    } else if (vitorias >= 91 && vitorias <= 100) {
        nivel = "Lendário"
    } else if (vitorias >= 101) {
        nivel = "Imortal"
    } else {
        nivel = "Indefinido"
    }


    return `O Herói tem de saldo de **${saldoVitorias}** está no nível de **${nivel}**`
}


for (let i = 0; i < jogadores.length; i++) {
    const { vitorias, derrotas } = jogadores[i]
    const resultado = calcularRankeadas(vitorias, derrotas)
    console.log(resultado)
}

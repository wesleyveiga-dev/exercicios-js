// Recebe o numero de visualizações
let visualizacao = prompt("Digite o numero de visualizações")
// Verificação de numero valido
if(isNaN(visualizacao)) {
    console.log("Dados invalidos")
} else {
let visualizacaoNumerica = Number(visualizacao)

    if (visualizacaoNumerica >= 1000) { 
        console.log ("Prioridade Alta: Noticia Viral")
    } else if (visualizacaoNumerica >=500) { 
        console.log ("Prioridade Média: Noticia em destaque") 
    } else {
        console.log("Prioridade Baixa: Continue Promovendo")
    }
}




let visualizacao = prompt("Digite o numero de visualizações")

if(isNaN(visualizacao)) {
    console.log("Dados invalidos")
} else {
    let visualizacaoNumerica = Number(visualizacao)

    if (visualizacaoNumerica >= 1000) { 
        console.log ("priorade alta")
    } else if (visualizacaoNumerica >=500) { 
        console.log ("prioridade média") 
    } else {
        console.log("prioridade baixa")
    }
}

// 1000 - ...
// 500 - 999
// ... - 499


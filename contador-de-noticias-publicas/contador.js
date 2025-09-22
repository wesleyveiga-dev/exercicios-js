const listaDeNoticias = ["Mensalao", "Lava Jato", "Rachadinhas", "Laranjas", "Furto do INSS"]


for (let i = 0; i < 5; i++ ) {
    let strinInterpolation = `Noticia ${i} publicada pela InterNews`

    if (i === 2) {
        console.log("Noticia especial demais " + i)
    } else {
        console.log("Noticia " + i + " publicada pela InterNews")
    }
}

console.log("Todas as notícias foram publicadas")

function addParagraph(message) {
    const newParagraph = document.createElement('p');
    newParagraph.innerText = message;

    const placeHolder = document.getElementById("placeholder")
    placeHolder.appendChild(newParagraph)
}
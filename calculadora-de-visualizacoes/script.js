// Recebe visualizações das notícias
let visualizaçõesNoticia1 = prompt("Digite as visualizações da primeira notícia");
let visualizaçõesNoticia2 = prompt("Digite as visualizações da segunda notícia");

// Converte strings para números
visualizaçõesNoticia1 = Number(visualizaçõesNoticia1);
visualizaçõesNoticia2 = Number(visualizaçõesNoticia2);

// Calcula o total
let totalVisualizacoes = visualizaçõesNoticia1 + visualizaçõesNoticia2;

// Exibe o total
console.log("Total de visualizações: " + totalVisualizacoes);

// Verifica se é uma soma alta
if (totalVisualizacoes > 500) {
  alert("Visualizações alta! Notícia em destaque!");
} else {
  alert("Visualizações normais. Continue promovendo!");
}

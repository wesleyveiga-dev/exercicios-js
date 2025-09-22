// Recebe a categoria da noticia

let categoria = prompt("Digite a categoria da noticia, (Tecnologia, Esportes, Cultura);");

// Usa switch para verificar as categoria

switch (categoria) {
    case "tecnologia":
        alert ("Noticia de Tecnologia! Destaque no Portal de Inovação.");
break;

case "esportes":
    alert ("Noticia de Esportes! Grandes jogos e resultados em destaque. ");
    break;

case "cultura": 
    alert ("Noticia de Cultura! Eventos, artes e muito mais.");
    break;
   
    // Usado para categorias invalidas

    default:
        alert ("Noticia invalida! Escolha noticias de Tecnologia, Esportes ou Cultura.");
        break;
} 
function mostrarMensagem(){
    alert("A Inteligência Artificial já faz parte do nosso dia a dia e continuará evoluindo nos próximos anos!");
}

const curiosidades = [
    "A IA consegue reconhecer rostos em fotografias.",
    "Carros autônomos utilizam Inteligência Artificial para dirigir.",
    "Assistentes virtuais como Siri e Google Assistente usam IA.",
    "A IA é utilizada para detectar doenças em exames médicos.",
    "Sistemas de recomendação de filmes e músicas usam Inteligência Artificial."
];

function novaCuriosidade(){

    const numero = Math.floor(Math.random() * curiosidades.length);

    document.getElementById("curiosidade").innerHTML = curiosidades[numero];

}
/*
Exercício 2 (vale nota)
CRIAR UM "BANCO DE DADOS" DE ALGUMA DAS SEGUINTES CATEGORIAS:
LIVROS, FILMES, SÉRIES, JOGOS, ANIMES.
USANDO OBJETOS, COM PELO MENOS 10 ELEMENTOS.

SEGUIR O MODELO ABAIXO:
*/

function criarArquivo(dados){
  const livrosJSON = JSON.stringify(dados)
  const fs = require('fs');
  fs.writeFileSync("livros.json", livrosJSON);
}

//criarArquivo(livros)
let arquivo
function lerArquivo(){
  arquivo = require("./livros.json")
}
lerArquivo()
//console.log(arquivo)

function mostrarLivros(lista){
  console.log("-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.BIBLIOTECA.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-")
  lista.forEach((livro) => {
      console.log(".-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.")
      console.log(livro.titulo + " - " + 
                  livro.autor + "\nAno: " + 
                  livro.ano + " \nPáginas: " +
                  livro.paginas + " \nPreço: R$ "+ 
                  livro.preco.toFixed(2).replaceAll(".",",") + "\nSinope: "+ 
                  livro.sinopse)
  })
}
mostrarLivros(arquivo)

let livrosFiltrados = arquivo.filter((livro) => livro.preco >80)
mostrarLivros(livrosFiltrados)

let livrosDesconto = arquivo.map((livro) => {
    return {...livro, preco: livro.preco * 0.5}
})
mostrarLivros(livrosDesconto)


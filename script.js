import {produtos} from './data.js'


// EXERCICIO 1
//function todosPromocao (produtos) {
 //   const produtosPromocao = []
  //  const resultado = produtos.filter(produto => produto.promocao === true)
    
  //  produtosPromocao.push(resultado)
    
   // return produtosPromocao


//}
//console.log(todosPromocao(produtos))


//EXERCICIO 2


//function descontoTrinta (produtos) {
  //  const produtosDesconto = []
    

    //    const resultado = produtos.map(produto => {
      //      console.log(produto)
        //    if(produto.promocao === true) {
         //   produto.preco = produto.preco * 0.7
         //   produtosDesconto.push(produto)
        // }

        //})
      
    
    //return produtosDesconto
//}

//console.log(descontoTrinta(produtos))


//EXERCICIO 3

// function coresDisponiveis (produtos) {
//     const cores_disponiveis = []
//     return produtos.filter(produto => produto.cores.includes('branco')) 
// }

// console.log(coresDisponiveis(produtos))

//EXERCICIO 4
 
function produtosNome (texto) {
 
    return produtos.filter(produto => produto.nome.toLowerCase().includes(texto.toLowerCase()))

console.log(produtosNome("GE"))


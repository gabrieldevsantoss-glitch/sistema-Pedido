



import { listarProdutos } from "../backend/api.js";
let MostrarTotal = document.getElementById('Total')

let corpoTabela = document.getElementById('corpoTabela')
let produtos = listarProdutos()
let total = 0
let todosProdutos = produtos.map ( (p) => ` <tr> <td> ${p.descricao}</td> <td> ${p.valor}<td>  </tr> `)
corpoTabela.innerHTML = todosProdutos.join( " ")

let option = document.getElementById('SelectProdutos')
let quantidade = document.getElementById('InputQuantidade')
let BotAddCarrinho = document.getElementById('BotAddCarrinho')


todosProdutos = produtos.map( (p) => `<option> ${p.descricao}</option>` )
option.innerHTML = todosProdutos.join()

MostrarTotal.innerHTML = total + '$RS'

BotAddCarrinho.onclick = function teste () {
    let DescProduto = option.value
    produtos.forEach(p => {
        if(DescProduto === p.descricao){
            
            let ValorProduto = p.valor
            total += quantidade.value * ValorProduto 
            console.log(total)
            MostrarTotal.innerHTML = total + '$RS'
        }       
        console.log(total)
    });


}







import Produto from "./Produto.js";


export default class ItemPedido {
    #qtdItem;
    #valUnidade;
    #produto;


    constructor(qtd, produto) {
        this.qtdItem = qtd;
        this.produto = produto;
    }

    
    get qtdItem() {
        return this.#qtdItem;
    }

    get valUnidade() {
        return this.#valUnidade;
    }

    
    get produto() {
        return this.#produto;
    }


    set qtdItem(qtd) {
        const valNum = parseFloat(qtd);

        if (isNaN(valNum)) {
            console.log('quantidade inválida');
        } else {
            if (valNum <= 0) {
                console.log('a quantidade deve ser positiva');
            } else {
                this.#qtdItem = valNum;
            }
        }
    }

  
    set produto(prodNovo) {
        if (prodNovo instanceof Produto) {
            this.#produto = prodNovo;

          
            this.#valUnidade = prodNovo.valProduto;
        } else {
            console.log('O produto deve ser um objeto da classe Produto');
        }
    }
}
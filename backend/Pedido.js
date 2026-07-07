
import ItemPedido from "./ItemPedido.js";


export default class Pedido {
 
    #idPedido;
    #valTotal;
    #itens;

    constructor(id) {
       
        this.#idPedido = id;

        this.#valTotal = 0;

        this.#itens = [];
    }

    
    adicionarItem(qtd, produto) {
        
        const item = new ItemPedido(qtd, produto);

       
        this.#itens.push(item);

        
        this.#valTotal += qtd * produto.valProduto;
    }

  
    get idPedido() {
        return this.#idPedido;
    }

    get valTotal() {
        return this.#valTotal;
    }


    get itens() {
        return this.#itens;
    }
}
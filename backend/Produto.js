
export default class Produto {
   
    #descricao;
    #valProduto;

 
    constructor(descricao, valor) {
        
        this.descricao = descricao;
        this.valProduto = valor;
    }

    
    get descricao() {
        return this.#descricao;
    }

    
    get valProduto() {
        return this.#valProduto;
    }

   
    set descricao(descricaoNova) {
        this.#descricao = descricaoNova;
    }

    
    set valProduto(valor) {
       
        const valNum = parseFloat(valor);

        
        if (isNaN(valNum)) {
            console.log('valor inválido');
        } else {
            
            if (valNum <= 0) {
                console.log('o valor deve ser positivo');
            } else {
               
                this.#valProduto = valNum;
            }
        }
    }
}
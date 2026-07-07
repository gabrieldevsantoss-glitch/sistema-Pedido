
import Produto from "./Produto.js";

import { produtos } from "./dados.js";
export function cadastrarProduto(descricao, valor) {
    const p = new Produto(descricao, valor);
    produtos.push(p);
}
export function listarProdutos() {
    const resp = produtos.map(
        (prod, ind) => (
            { 
                ind: ind,
                descricao: prod.descricao,
                valor: prod.valProduto
            }
        )
    );

    return resp;
}

export function removerProduto(ind) {
    if (produtos[ind] != undefined) {
        produtos.splice(ind, 1);
    }
}

export function buscarProduto(ind) {
    const prod = produtos[ind];

    if (prod != undefined) {
        return {
            ind: ind,
            descricao: prod.descricao,
            valor: prod.valProduto
        };
    }

    
    return null;
}


export function alterarProduto(ind, descricao, valor) {
    const prod = produtos[ind];

    if (prod != undefined) {
        prod.descricao = descricao;
        prod.valProduto = valor;
    }
}
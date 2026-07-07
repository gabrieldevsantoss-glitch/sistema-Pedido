
import { buscarProduto, alterarProduto } from "../backend/api.js";


const urlAtual = window.location.href;


const url = new URL(urlAtual);

const ind = url.searchParams.get('ind');

const produto = buscarProduto(ind);


const inpInd = document.getElementById('ind');
const inpDescricao = document.getElementById('descricao');
const inpValor = document.getElementById('valor');


if (produto != null) {
    inpInd.value = produto.ind;
    inpDescricao.value = produto.descricao;
    inpValor.value = produto.valor;
}


const btnAlterarProduto = document.getElementById('btnAlterarProduto');


btnAlterarProduto.onclick = (event) => {
    
    event.preventDefault();

  
    const ind = inpInd.value;
    const descricao = inpDescricao.value;
    const valor = inpValor.value;

    
    if (descricao == '' || valor == '') {
        alert('É necessário informar a descrição e o preço');
        return;
    }

    
    if (valor <= 0) {
        alert('O preço deve ser positivo');
        return;
    }

    const preco = parseFloat(valor);

    // Exibe no console os dados que serão alterados.
    //console.log(`Descricao: ${descricao} - Preco: ${preco}`);

    // Chama a API simulada para alterar o produto.
    alterarProduto(ind, descricao, preco);

    // Depois da alteração, redireciona o usuário
    // para a página de listagem de produtos.
    window.location.href = 'http://127.0.0.1:5500/frontend/listagemProdutos.html';
};

// Seleciona o botão de cancelar.
const btnCancelar = document.getElementById('btnCancelar');

// Ao clicar em cancelar, o usuário volta para a listagem
// sem alterar nada.
btnCancelar.onclick = () => {
    window.location.href = 'http://127.0.0.1:5500/frontend/listagemProdutos.html';
};
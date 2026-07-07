// Importa da API as funções necessárias para esta página:
// - listarProdutos(): devolve os produtos cadastrados
// - removerProduto(): remove um produto a partir do índice
import { listarProdutos, removerProduto } from "../backend/api.js";

// Busca a lista de produtos no backend.
// A ideia aqui é popular dinamicamente o <select> da página.
const listaProdutos = listarProdutos();

// Variável que irá armazenar o HTML das opções do <select>.
let html = '';

// Percorre a lista de produtos para montar uma <option> para cada item.
for (let i = 0; i < listaProdutos.length; i++) {
    const item = listaProdutos[i];

    // Cada option recebe:
    // - no value: o índice do produto no array
    // - no texto exibido: a descrição do produto
    html += `<option value="${item.ind}">${item.descricao}</option>`;
}

// Localiza no HTML o elemento <select>.
const select = document.getElementById('idProduto');

// Insere dentro do <select> todas as opções montadas no laço.
select.innerHTML = html;

/*
Versão alternativa usando map(), que faz a mesma ideia
de forma mais compacta:

const options = listaProdutos.map(
    (item) => `<option value="${item.ind}">${item.descricao}</option>`
);
const select = document.getElementById('idProduto');
select.innerHTML = options.join('');
*/

// Localiza o botão responsável por remover o produto selecionado.
const btnRemoverProduto = document.getElementById('btnRemoverProduto');

// Define o comportamento ao clicar no botão.
btnRemoverProduto.onclick = (event) => {
    // Impede o envio padrão do formulário.
    event.preventDefault();

    // O value do <select> vem como texto.
    // Por isso usamos parseInt para transformar em número inteiro.
    const idProduto = parseInt(select.value);

    // Chama a API simulada para remover o produto correspondente.
    removerProduto(idProduto);
};
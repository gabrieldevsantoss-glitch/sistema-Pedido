// Importa da "API" a função responsável por cadastrar um novo produto.
// Repare que o frontend não acessa diretamente os dados.
// Ele conversa com o backend por meio dessa função.
import { cadastrarProduto } from "../backend/api.js";

// Localiza no HTML o botão usado para enviar o formulário.
const btnCadProduto = document.getElementById('btnCadProduto');

// Define o que acontece quando o usuário clica no botão.
btnCadProduto.onclick = (event) => {
    // Como o botão está dentro de um <form>, o comportamento padrão seria
    // recarregar a página ou tentar enviar o formulário.
    // preventDefault() impede isso.
    event.preventDefault();

    // Captura os valores digitados pelo usuário nos campos do formulário.
    const descricao = document.getElementById('descricao').value;
    const valor = document.getElementById('valor').value;

    // Validação simples:
    // verifica se o usuário preencheu os dois campos.
    if (descricao == '' || valor == '') {
        alert('É necessário informar a descrição e o preço');
        return; // encerra a execução da função
    }

    // Outra validação:
    // o preço precisa ser maior que zero.
    if (valor <= 0) {
        alert('O preço deve ser positivo');
        return; // encerra a execução da função
    }

    // O valor vindo de um input HTML normalmente é texto.
    // Por isso fazemos a conversão para número decimal.
    const preco = parseFloat(valor);

    // Mostra no console o que foi digitado.
    // Isso é útil durante os testes e depuração.
    console.log(`Descricao: ${descricao} - Preco: ${preco}`);

    // Chama a função da API simulada para cadastrar o produto.
    // Nesse momento, o frontend envia os dados para o backend.
    cadastrarProduto(descricao, preco);
};
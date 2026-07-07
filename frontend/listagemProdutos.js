import { listarProdutos , removerProduto } from "../backend/api.js";

const corpoTabela = document.querySelector('#tbProdutos tbody');

function atualizarTela() {
    const produtos = listarProdutos();
    //console.log(produtos);
    const linhasProdutos = produtos.map( 
        (p) => `<tr>
            <td>${p.descricao}</td>
            <td>${p.valor}</td>
            <td><a href='./alterarProduto.html?ind=${p.ind}'>✏️</a></td>
            <td class="removeProduto" data-desc=${p.descricao} data-ind=${p.ind}>❌</td>
        </tr>`
    )

    //console.log(linhasProdutos);

    corpoTabela.innerHTML = linhasProdutos.join('');

    /*Criando os cliques para remoção do produto*/
    const tds = document.querySelectorAll('td.removeProduto');
    tds.forEach((td) => td.onclick = () => remocaoProduto(td.dataset.desc, td.dataset.ind));
}

atualizarTela();

function remocaoProduto(descricao, ind) {
    const resp = confirm(`Tem certeza de deseja remover o produto: ${descricao}`)
    if (resp == true) {
        removerProduto(ind);
        atualizarTela();
    }
}

// Importa da API as funções necessárias para esta tela:
// - listarProdutos(): devolve todos os produtos
// - removerProduto(): remove um produto escolhido
import { listarProdutos, removerProduto } from "../backend/api.js";
import { produtos } from "../backend/dados.js";

// Função responsável por atualizar a tabela na tela.
// Sempre que um produto for removido, por exemplo,
// essa função pode ser chamada novamente para reconstruir a lista.
function atualizarTela() {
    // Busca os produtos no backend.
    const produtos = listarProdutos();

    // Para cada produto, cria uma linha de tabela (<tr>).
    const linhasProdutos = produtos.map(
        (p) => `<tr>
            <td>${p.descricao}</td>
            <td>${p.valor}</td>
            <td><a href="./alterarProduto.html?ind=${p.ind}">✏️</a></td>
            <td class="removeProduto" data-desc="${p.descricao}" data-ind="${p.ind}">❌</td>
        </tr>`
    );

    // Seleciona o corpo da tabela.
    // É dentro dele que as linhas dos produtos serão inseridas.
    const corpoTabela = document.querySelector('#tbProdutos tbody');

    // Junta todas as linhas em uma string única
    // e coloca dentro do tbody da tabela.
    corpoTabela.innerHTML = linhasProdutos.join('');

    /*
        Depois que o HTML é inserido na página,
        precisamos configurar os cliques dos elementos de remoção.
        Cada td com a classe "removeProduto" funciona como um botão de exclusão.
    */
    const tds = document.querySelectorAll('td.removeProduto');

    /*
        Para cada célula encontrada, associamos um evento de clique.

        O objeto "td" representa uma célula da tabela.
        Como ela possui atributos data-desc e data-ind,
        podemos acessá-los no JavaScript usando a propriedade .dataset.

        Exemplo:
        - data-desc  -> td.dataset.desc
        - data-ind   -> td.dataset.ind

        Repare que:
        1. no HTML usamos nomes com hífen: data-ind
        2. no JavaScript acessamos sem "data-" e usando dataset:
           td.dataset.ind

        O dataset é justamente um objeto que reúne todos os atributos
        personalizados que começam com "data-".
    */
    tds.forEach(
        (td) => td.onclick = () => remocaoProduto(td.dataset.desc, td.dataset.ind)
    );
}

// Chamamos a função logo ao abrir a página,
// para que a tabela seja preenchida imediatamente.
atualizarTela();

// Função responsável por confirmar e executar a remoção de um produto.
function remocaoProduto(descricao, ind) {
    // confirm() mostra uma caixa de diálogo com OK e Cancelar.
    const resp = confirm(`Tem certeza de que deseja remover o produto: ${descricao}?`);

    // Só remove se o usuário confirmar.
    if (resp == true) {
        removerProduto(ind);

        // Após remover, atualizamos a tabela novamente
        // para refletir a alteração na tela.
        atualizarTela();
    }
}

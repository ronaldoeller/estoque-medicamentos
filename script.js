/**
 * @file Script para buscar dados de medicamentos e renderizá-los como cards na página.
 */

/**
 * O contêiner do DOM onde os cards de medicamentos serão inseridos.
 * @type {HTMLElement}
 */
let cardContainer = document.querySelector(".card-container");

/**
 * O campo de input onde o usuário digitará o termo de busca.
 * @type {HTMLInputElement}
 */
const caixaBusca = document.querySelector("header input");

/**
 * Array para armazenar os dados dos medicamentos buscados do arquivo JSON.
 * @type {Array<{nome: string, descricao: string, laboratorio: string, preco: string, data_validade: string, posologia: string, qtd_dias: string, imagem: string}>}
 */
let dados = [];

/**
 * Função assíncrona que busca os dados do arquivo 'data.json'.
 * Após a busca, converte a resposta para JSON, armazena na variável global 'dados'
 * e chama a função 'renderizarCards' para exibir os dados na tela.
 * @async
 * @returns {Promise<void>}
 * @description Adiciona um listener ao campo de busca para filtrar os resultados dinamicamente.
 */
async function iniciarBusca() {
    // Se os dados ainda não foram carregados, busca no JSON.
    if (dados.length === 0) {
        try {
            let resposta = await fetch("data.json");  // Retorna os dados do arquivo data.json
             dados = await resposta.json();  // Converte os dados para JSON
        } catch (error) {
            console.error("Erro ao buscar os dados:", error);  // Loga qualquer erro que ocorra durante a busca
            return;  // Sai da função se houver um erro
        }
    }

    // Converte o termo de busca para minúsculas para uma busca case-insensitive.
    const termoBusca = caixaBusca.value.toLowerCase();

    // Filtra o array 'dados' original.
    const dadosFiltrados = dados.filter(dado => {
        // Verifica se o nome, a descrição, a substância ou o laboratório do medicamento (em minúsculas) incluem o termo de busca.
        const nome = dado.nome.toLowerCase();
        const descricao = dado.descricao.toLowerCase();
        const laboratorio = dado.laboratorio.toLowerCase();
        
        return nome.includes(termoBusca) || descricao.includes(termoBusca) || laboratorio.includes(termoBusca);
    });

    // Renderiza novamente os cards, mas desta vez apenas com os dados filtrados.
    renderizarCards(dadosFiltrados);
}

/**
 * Renderiza os cards na página a partir de um array de dados.
 * Para cada objeto no array, cria um elemento <article> (card) e o adiciona ao 'cardContainer'.
 * @param {Array<{nome: string, descricao: string, laboratorio: string, preco: string, data_validade: string, posologia: string, qtd_dias: string, imagem: string}>} dadosParaRenderizar - O array de objetos de medicamentos a ser renderizado.
 */
function renderizarCards(dadosParaRenderizar) {
    // Limpa o contêiner de cards antes de adicionar os novos.
    // Isso é crucial para que os resultados da busca não sejam apenas adicionados aos existentes.
    cardContainer.innerHTML = "";
    // Itera sobre cada objeto 'dado' dentro do array 'dadosParaRenderizar'.
    for (let dado of dadosParaRenderizar) { 
        let article = document.createElement("article"); // Cria um novo elemento HTML <article> para representar o card.
        article.classList.add("card"); // Adiciona a classe CSS 'card' ao elemento <article> para estilização.
        // Define o conteúdo HTML interno do card usando um template literal para inserir os dados dinâmicos.
        article.innerHTML = ` 
            <hr>
            <br>
            <img src="${dado.imagem}" alt="Imagem do medicamento ${dado.nome}" class="card-imagem">
            <h2>${dado.nome}</h2>
            <p>Descrição: ${dado.descricao}</p>
            <p>Laboratório: ${dado.laboratorio}</p>
            <p>Preço: ${dado.preco}</p>
            <p>Data de Validade: ${dado.data_validade}</p>
            <p>Posologia: ${dado.posologia}</p>
            <p>Dias Tratamento: ${dado.qtd_dias}</p>
        `;
        cardContainer.appendChild(article); // Anexa o card recém-criado como um filho do 'cardContainer' no DOM, tornando-o visível na página.
    }
}
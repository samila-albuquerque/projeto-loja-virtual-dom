// ---------- MÉTODO SIMPLES ----------
// Criando o título da página
const body = document.querySelector("body");
body.innerHTML += '<h1 id="titulo">Bem-vindo à nossa Loja!</h1>';


// ---------- MÉTODO COMPLEXO ----------
// 1. Criar o elemento container do produto
const produtoContainer = document.createElement("div");
produtoContainer.id = "produto";

// 2. Criar os elementos internos (filhos)
const nomeProduto = document.createElement("h2");
nomeProduto.innerText = "Teclado Mecânico RGB";

const descricaoProduto = document.createElement("p");
descricaoProduto.innerText = "Teclado switch blue com retroiluminação personalizável e design ergonômico.";

const precoProduto = document.createElement("p");
precoProduto.innerText = "R$ 259,90";

// Bônus: Adicionando uma imagem (elemento filho extra)
const imagemProduto = document.createElement("img");
imagemProduto.src = "https://placehold.co/200x150"; // Link de imagem temporária
imagemProduto.alt = "Imagem do Teclado";

// 3. Montar a estrutura (adicionar os filhos ao container)
produtoContainer.appendChild(nomeProduto);
produtoContainer.appendChild(descricaoProduto);
produtoContainer.appendChild(precoProduto);
produtoContainer.appendChild(imagemProduto);

// 4. Adicionar o produto completo ao body da página
body.appendChild(produtoContainer);

// Mudando a cor do título para azul
document.getElementById("titulo").style.color = "blue";

// Mudando a cor do preço para verde (estilo de promoção)
precoProduto.style.color = "green";
precoProduto.style.fontWeight = "bold";
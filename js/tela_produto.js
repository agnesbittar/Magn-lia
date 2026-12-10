// Página do produto: lê o produto na URL (?produto=serum) e monta a página com os dados de produtos_dados.js

// ---------- 1. descobre qual produto mostrar ----------
const parametros = new URLSearchParams(window.location.search);
let idProduto = parametros.get("produto");

// se não vier produto na URL, ou se o nome não existir, mostra o sérum
if (!idProduto || !Object.prototype.hasOwnProperty.call(PRODUTOS, idProduto)) {
  idProduto = "serum";
}
const produto = PRODUTOS[idProduto];

// ---------- 2. funções úteis ----------
// formata o número como dinheiro brasileiro: R$ 59,90
function dinheiro(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// cria um elemento com classe e texto
function criar(tag, classe, texto) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (texto !== undefined) elemento.textContent = texto;
  return elemento;
}

// ---------- 3. preenche a página ----------
document.title = produto.nome + " | Magnólia";
document.getElementById("nome-produto").textContent = produto.nome;
document.getElementById("descricao-produto").textContent = produto.descricao;

// caminho de navegação
const linkCategoria = document.getElementById("crumb-categoria");
linkCategoria.textContent = produto.categoria.nome;
linkCategoria.href = "produtos.html#" + produto.categoria.ancora;
document.getElementById("crumb-produto").textContent = produto.nome;

// foto
const foto = document.getElementById("foto-produto");
foto.src = produto.imagem;
foto.alt = produto.nome + " Magnólia";

// selos com tooltip
const areaSelos = document.getElementById("selos");
produto.selos.forEach(function (selo) {
  const emblema = criar("span", "badge rounded-pill selo", selo[0]);
  emblema.tabIndex = 0;
  emblema.setAttribute("data-bs-toggle", "tooltip");
  emblema.setAttribute("data-bs-title", selo[1]);
  areaSelos.appendChild(emblema);
});

// como usar e benefícios
produto.comoUsar.forEach(function (passo) {
  document.getElementById("como-usar").appendChild(criar("li", "", passo));
});
produto.beneficios.forEach(function (beneficio) {
  document.getElementById("beneficios").appendChild(criar("li", "", beneficio));
});

// barras de progresso com o texto dentro
const areaAvaliacoes = document.getElementById("avaliacoes");
produto.avaliacoes.forEach(function (avaliacao, i) {
  const bloco = criar("div", "mb-3");
  const rotulo = criar("label", "fw-semibold mb-1", avaliacao[0]);
  rotulo.id = "rotulo-avaliacao-" + i;

  const barra = criar("div", "progress");
  barra.setAttribute("role", "progressbar");
  barra.setAttribute("aria-labelledby", rotulo.id);
  barra.setAttribute("aria-valuenow", avaliacao[1]);
  barra.setAttribute("aria-valuemin", "0");
  barra.setAttribute("aria-valuemax", "100");

  const preenchimento = criar("div", "progress-bar", avaliacao[1] + "%");
  preenchimento.style.width = avaliacao[1] + "%";

  barra.appendChild(preenchimento);
  bloco.appendChild(rotulo);
  bloco.appendChild(barra);
  areaAvaliacoes.appendChild(bloco);
});

// produtos relacionados: primeiro os da mesma categoria, depois os outros
const outros = Object.keys(PRODUTOS).filter(function (chave) {
  return chave !== idProduto;
});
outros.sort(function (a, b) {
  const mesmaA = PRODUTOS[a].categoria.ancora === produto.categoria.ancora;
  const mesmaB = PRODUTOS[b].categoria.ancora === produto.categoria.ancora;
  return Number(mesmaB) - Number(mesmaA);
});

const areaRelacionados = document.getElementById("relacionados");
outros.slice(0, 3).forEach(function (chave) {
  const item = PRODUTOS[chave];
  const coluna = criar("div", "col");
  coluna.innerHTML =
    '<article class="card h-100 text-center card_produto">' +
    '<img src="' + item.imagem + '" class="card-img-top" alt="' + item.nome + ' Magnólia">' +
    '<div class="card-body">' +
    '<h3 class="card-title h5">' + item.nome + "</h3>" +
    '<p class="card-text produto_preco_card">' + dinheiro(item.opcoes[0].preco) + "</p>" +
    '<a href="tela_produto.html?produto=' + chave + '" class="btn btn-magnolia">Ver produto</a>' +
    "</div></article>";
  areaRelacionados.appendChild(coluna);
});

// ---------- 4. dropdown de opções, quantidade e modal ----------
const botaoOpcao = document.getElementById("botao-opcao");
const menuOpcoes = document.getElementById("menu-opcoes");
const precoTela = document.getElementById("preco-produto");
const campoQuantidade = document.getElementById("quantidade");

let opcaoAtual = produto.opcoes[0];

document.getElementById("rotulo-opcao").textContent = produto.opcao;
botaoOpcao.textContent = opcaoAtual.rotulo;
precoTela.textContent = dinheiro(opcaoAtual.preco);

// cria os itens do dropdown (tamanho, tom ou versão)
produto.opcoes.forEach(function (opcao, i) {
  const li = criar("li");
  const botao = criar("button", "dropdown-item item_opcao", opcao.rotulo + " – " + dinheiro(opcao.preco));
  botao.type = "button";
  if (i === 0) botao.classList.add("active");

  botao.addEventListener("click", function () {
    opcaoAtual = opcao;
    botaoOpcao.textContent = opcao.rotulo;
    precoTela.textContent = dinheiro(opcao.preco);

    menuOpcoes.querySelectorAll(".item_opcao").forEach(function (outro) {
      outro.classList.remove("active");
    });
    botao.classList.add("active");
  });

  li.appendChild(botao);
  menuOpcoes.appendChild(li);
});

// garante que a quantidade fique entre 1 e 10
function lerQuantidade() {
  let quantidade = parseInt(campoQuantidade.value, 10);
  if (isNaN(quantidade) || quantidade < 1) quantidade = 1;
  if (quantidade > 10) quantidade = 10;
  campoQuantidade.value = quantidade;
  return quantidade;
}
campoQuantidade.addEventListener("change", lerQuantidade);

// guarda o item no carrinho (localStorage), que a página carrinho.html lê depois
const CHAVE_CARRINHO = "magnolia_carrinho";

function adicionarAoCarrinho(quantidade) {
  let itens = [];
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_CARRINHO));
    if (Array.isArray(salvo)) itens = salvo;
  } catch (erro) {
    itens = [];
  }

  // o mesmo produto com a mesma opção só soma a quantidade
  const codigo = idProduto + "|" + opcaoAtual.rotulo;
  const existente = itens.find(function (item) {
    return item.codigo === codigo;
  });

  if (existente) {
    existente.quantidade = Math.min(existente.quantidade + quantidade, 10);
  } else {
    itens.push({
      codigo: codigo,
      id: idProduto,
      nome: produto.nome,
      imagem: produto.imagem,
      opcaoNome: produto.opcao,
      opcao: opcaoAtual.rotulo,
      preco: opcaoAtual.preco,
      quantidade: quantidade
    });
  }

  try {
    localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(itens));
  } catch (erro) {
    // sem armazenamento disponível, o carrinho simplesmente não é guardado
  }
}

// ao clicar em "Adicionar ao carrinho", guarda o item (não depende do modal abrir)
document.querySelector('[data-bs-target="#modalCarrinho"]').addEventListener("click", function () {
  adicionarAoCarrinho(lerQuantidade());
});

// antes de abrir o modal, preenche com o que a pessoa escolheu
document.getElementById("modalCarrinho").addEventListener("show.bs.modal", function () {
  const quantidade = lerQuantidade();

  document.getElementById("modal-imagem").src = produto.imagem;
  document.getElementById("modal-nome").textContent = produto.nome;
  document.getElementById("modal-opcao-nome").textContent = produto.opcao;
  document.getElementById("modal-opcao").textContent = opcaoAtual.rotulo;
  document.getElementById("modal-quantidade").textContent = quantidade;
  document.getElementById("modal-total").textContent = dinheiro(opcaoAtual.preco * quantidade);
});

// ---------- 5. tooltips ----------
// só depois de criar os selos, ativa os tooltips do Bootstrap
document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(function (elemento) {
  new bootstrap.Tooltip(elemento);
});
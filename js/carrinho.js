// Página do carrinho: lê os itens guardados pela página do produto e mostra a lista, o resumo e o cupom

const CHAVE_CARRINHO = "magnolia_carrinho";
const CHAVE_CUPOM = "magnolia_cupom";
const MAXIMO_POR_ITEM = 10;
const FRETE_FIXO = 15;             // valor do frete, em reais
const FRETE_GRATIS_ACIMA = 150;    // frete grátis a partir deste subtotal
const CHAVE_PIX = "05263955243";   // chave Pix mostrada no pagamento (troque pela real)
const FAVORECIDO = "Magnólia Beleza";
const CUPONS = {                   // código: percentual de desconto
  MAGNOLIA10: 10,
  BEMVINDA15: 15
};

// ---------- elementos da página ----------
const areaVazia = document.getElementById("carrinho-vazio");
const areaConteudo = document.getElementById("carrinho-conteudo");
const listaCarrinho = document.getElementById("lista-carrinho");
const contagem = document.getElementById("contagem-itens");
const linhaDesconto = document.getElementById("linha-desconto");
const avisoFrete = document.getElementById("aviso-frete");
const formCupom = document.getElementById("form-cupom");
const campoCupom = document.getElementById("campo-cupom");
const mensagemCupom = document.getElementById("cupom-mensagem");

// ---------- funções úteis ----------
// formata o número como dinheiro brasileiro: R$ 59,90
function dinheiro(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// cria um elemento com classe e texto (textContent evita injetar HTML)
function criar(tag, classe, texto) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (texto !== undefined) elemento.textContent = texto;
  return elemento;
}

function lerCarrinho() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_CARRINHO));
    return Array.isArray(salvo) ? salvo : [];
  } catch (erro) {
    return [];
  }
}

function salvarCarrinho(itens) {
  try {
    localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(itens));
  } catch (erro) {
    // sem armazenamento disponível: a lista continua só nesta visita
  }
}

function lerCupom() {
  try {
    const codigo = localStorage.getItem(CHAVE_CUPOM);
    return codigo && CUPONS[codigo] ? codigo : "";
  } catch (erro) {
    return "";
  }
}

function salvarCupom(codigo) {
  try {
    if (codigo) localStorage.setItem(CHAVE_CUPOM, codigo);
    else localStorage.removeItem(CHAVE_CUPOM);
  } catch (erro) {
    // ignora
  }
}

// ---------- estado ----------
let itens = lerCarrinho();
let cupomAtual = lerCupom();
let totalAtual = 0;          // total mostrado no resumo, usado no pagamento
let compraConfirmada = false;

// ---------- desenho da página ----------
function criarItem(item, posicao) {
  const li = criar("li", "item");

  const foto = criar("img", "item__foto");
  foto.src = item.imagem;
  foto.alt = item.nome + " Magnólia";

  const info = criar("div", "item__info");
  const titulo = criar("h3", "item__nome");
  const link = criar("a", "", item.nome);
  link.href = "tela_produto.html?produto=" + encodeURIComponent(item.id);
  titulo.appendChild(link);
  info.appendChild(titulo);
  info.appendChild(criar("p", "item__detalhe", item.opcaoNome + ": " + item.opcao));
  info.appendChild(criar("p", "item__detalhe", dinheiro(item.preco) + " cada"));

  const quantidade = criar("div", "item__quantidade");
  const menos = criar("button", "", "−");
  menos.type = "button";
  menos.setAttribute("aria-label", "Diminuir quantidade de " + item.nome);
  menos.disabled = item.quantidade <= 1;
  menos.addEventListener("click", function () {
    mudarQuantidade(posicao, -1);
  });

  const numero = criar("span", "", item.quantidade);
  numero.setAttribute("aria-live", "polite");

  const mais = criar("button", "", "+");
  mais.type = "button";
  mais.setAttribute("aria-label", "Aumentar quantidade de " + item.nome);
  mais.disabled = item.quantidade >= MAXIMO_POR_ITEM;
  mais.addEventListener("click", function () {
    mudarQuantidade(posicao, 1);
  });

  quantidade.appendChild(menos);
  quantidade.appendChild(numero);
  quantidade.appendChild(mais);

  const total = criar("p", "item__total", dinheiro(item.preco * item.quantidade));

  const remover = criar("button", "item__remover", "Remover");
  remover.type = "button";
  remover.setAttribute("aria-label", "Remover " + item.nome + " do carrinho");
  remover.addEventListener("click", function () {
    removerItem(posicao);
  });

  li.appendChild(foto);
  li.appendChild(info);
  li.appendChild(total);
  li.appendChild(quantidade);
  li.appendChild(remover);
  return li;
}

function desenhar() {
  const temItens = itens.length > 0;
  areaVazia.hidden = temItens;
  areaConteudo.hidden = !temItens;
  if (!temItens) return;

  // lista
  listaCarrinho.textContent = "";
  itens.forEach(function (item, posicao) {
    listaCarrinho.appendChild(criarItem(item, posicao));
  });

  const unidades = itens.reduce(function (soma, item) {
    return soma + item.quantidade;
  }, 0);
  contagem.textContent = "(" + unidades + (unidades === 1 ? " unidade)" : " unidades)");

  // valores
  const subtotal = itens.reduce(function (soma, item) {
    return soma + item.preco * item.quantidade;
  }, 0);

  const percentual = cupomAtual ? CUPONS[cupomAtual] : 0;
  const desconto = subtotal * percentual / 100;
  const baseFrete = subtotal - desconto;
  const frete = baseFrete >= FRETE_GRATIS_ACIMA ? 0 : FRETE_FIXO;
  const total = subtotal - desconto + frete;

  document.getElementById("resumo-subtotal").textContent = dinheiro(subtotal);
  document.getElementById("resumo-frete").textContent = frete === 0 ? "Grátis" : dinheiro(frete);
  document.getElementById("resumo-total").textContent = dinheiro(total);
  totalAtual = total;

  linhaDesconto.hidden = desconto === 0;
  document.getElementById("resumo-desconto").textContent = "- " + dinheiro(desconto);

  avisoFrete.textContent = frete === 0
    ? "Você ganhou frete grátis!"
    : "Faltam " + dinheiro(FRETE_GRATIS_ACIMA - baseFrete) + " para o frete grátis.";
}

// ---------- ações ----------
function mudarQuantidade(posicao, mudanca) {
  const nova = itens[posicao].quantidade + mudanca;
  itens[posicao].quantidade = Math.max(1, Math.min(MAXIMO_POR_ITEM, nova));
  salvarCarrinho(itens);
  desenhar();
}

function removerItem(posicao) {
  itens.splice(posicao, 1);
  salvarCarrinho(itens);
  desenhar();
}

document.getElementById("botao-limpar").addEventListener("click", function () {
  if (window.confirm("Deseja esvaziar o carrinho?")) {
    itens = [];
    salvarCarrinho(itens);
    desenhar();
  }
});

// cupom de desconto
formCupom.addEventListener("submit", function (evento) {
  evento.preventDefault();
  const codigo = campoCupom.value.trim().toUpperCase();

  if (codigo === "") {
    mensagemCupom.textContent = "Digite o código do cupom.";
    mensagemCupom.className = "cupom__mensagem erro";
    return;
  }

  if (CUPONS[codigo]) {
    cupomAtual = codigo;
    salvarCupom(codigo);
    mensagemCupom.textContent = "Cupom " + codigo + " aplicado: " + CUPONS[codigo] + "% de desconto.";
    mensagemCupom.className = "cupom__mensagem ok";
  } else {
    cupomAtual = "";
    salvarCupom("");
    mensagemCupom.textContent = "Cupom inválido. Confira o código.";
    mensagemCupom.className = "cupom__mensagem erro";
  }
  desenhar();
});

// ---------- pagamento via Pix (modal do Bootstrap) ----------
const modalPix = document.getElementById("modalPix");
const etapaPagar = document.getElementById("pix-etapa-pagar");
const etapaSucesso = document.getElementById("pix-etapa-sucesso");
const avisoCopiado = document.getElementById("pix-copiado");
const campoChave = document.getElementById("chave-pix");

// ao abrir o modal: volta para a etapa 1 e preenche valor, chave e favorecido
modalPix.addEventListener("show.bs.modal", function () {
  compraConfirmada = false;
  etapaPagar.hidden = false;
  etapaSucesso.hidden = true;
  avisoCopiado.textContent = "";
  campoChave.value = CHAVE_PIX;
  document.getElementById("pix-valor").textContent = dinheiro(totalAtual);
  document.getElementById("pix-favorecido").textContent = FAVORECIDO;
  document.getElementById("pix-titulo").textContent = "Pagamento via Pix";
});

// copiar a chave Pix
document.getElementById("botao-copiar").addEventListener("click", function () {
  function copiou() {
    avisoCopiado.textContent = "Chave copiada!";
  }
  function falhou() {
    campoChave.select();
    avisoCopiado.textContent = "Selecione a chave acima e copie (Ctrl + C).";
  }

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(CHAVE_PIX).then(copiou, falhou);
  } else {
    campoChave.select();
    try {
      document.execCommand("copy") ? copiou() : falhou();
    } catch (erro) {
      falhou();
    }
  }
});

// confirmar pagamento: mostra "Compra confirmada!" e esvazia o carrinho
document.getElementById("botao-confirmar-pagamento").addEventListener("click", function () {
  const numero = "MAG-" + String(Math.floor(100000 + Math.random() * 900000));

  document.getElementById("pedido-numero").textContent = numero;
  document.getElementById("pedido-total").textContent = dinheiro(totalAtual);
  document.getElementById("pix-titulo").textContent = "Pedido realizado";
  etapaPagar.hidden = true;
  etapaSucesso.hidden = false;

  compraConfirmada = true;
  itens = [];
  cupomAtual = "";
  salvarCarrinho(itens);
  salvarCupom("");
});

// ao fechar o modal depois de comprar, a página mostra a mensagem de pedido concluído
modalPix.addEventListener("hidden.bs.modal", function () {
  if (!compraConfirmada) return;
  document.getElementById("vazio-titulo").textContent = "Pedido realizado com sucesso!";
  document.getElementById("vazio-texto").textContent = "Obrigada por comprar na Magnólia. Em breve você receberá os detalhes por e-mail.";
  desenhar();
});

// ---------- início ----------
if (cupomAtual) {
  campoCupom.value = cupomAtual;
  mensagemCupom.textContent = "Cupom " + cupomAtual + " aplicado: " + CUPONS[cupomAtual] + "% de desconto.";
  mensagemCupom.className = "cupom__mensagem ok";
}
desenhar();
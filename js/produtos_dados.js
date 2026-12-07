// Dados de todos os produtos da Magnólia.
// A página tela_produto.html lê o endereço (?produto=serum) e mostra o produto correspondente.
// Para criar um produto novo, copie um bloco abaixo, troque a chave e preencha os dados.

// selos reaproveitados: [texto do selo, texto do tooltip]
const SELOS = {
  vegano: ["Vegano", "Sem ingredientes de origem animal"],
  parabenos: ["Sem parabenos", "Fórmula livre de parabenos"],
  derma: ["Dermatologicamente testado", "Testado sob acompanhamento dermatológico"],
  cruelty: ["Cruelty free", "Não testado em animais"],
  natural: ["Ativos naturais", "Fórmula com ingredientes de origem natural"]
};

// nomes das barras de avaliação por categoria
const CRITERIOS = {
  skincare: ["Hidratação", "Absorção rápida", "Textura leve", "Custo-benefício"],
  maquiagem: ["Pigmentação", "Durabilidade", "Conforto na pele", "Custo-benefício"],
  kits: ["Variedade", "Qualidade", "Presente ideal", "Custo-benefício"],
  cabelos: ["Nutrição", "Brilho", "Maciez", "Custo-benefício"]
};

// junta os nomes dos critérios com as notas de cada produto (notas de exemplo)
function avaliar(categoria, notas) {
  return CRITERIOS[categoria].map(function (nome, i) {
    return [nome, notas[i]];
  });
}

const PRODUTOS = {
  serum: {
    nome: "Sérum Facial",
    categoria: { nome: "Skincare", ancora: "skincare" },
    imagem: "imagem/produtos/serum.png",
    descricao: "Sérum leve, de rápida absorção, que hidrata e deixa a pele com aspecto saudável. Use pela manhã e à noite, sempre antes do hidratante.",
    opcao: "Tamanho",
    opcoes: [
      { rotulo: "30 ml", preco: 59.90 },
      { rotulo: "50 ml", preco: 84.90 },
      { rotulo: "100 ml", preco: 139.90 }
    ],
    selos: [SELOS.vegano, SELOS.parabenos, SELOS.derma],
    comoUsar: [
      "Limpe o rosto com o gel de limpeza.",
      "Aplique 3 a 4 gotas com a pele levemente úmida.",
      "Finalize com hidratante e, de dia, protetor solar."
    ],
    beneficios: ["Hidratação por mais tempo", "Textura leve, que não pesa na pele", "Indicado para todos os tipos de pele"],
    avaliacoes: avaliar("skincare", [92, 85, 88, 95])
  },

  creme: {
    nome: "Creme Facial",
    categoria: { nome: "Skincare", ancora: "skincare" },
    imagem: "imagem/produtos/creme.png",
    descricao: "Creme hidratante de textura macia, que nutre a pele ao longo do dia e prepara o rosto para a maquiagem.",
    opcao: "Tamanho",
    opcoes: [
      { rotulo: "50 g", preco: 69.90 },
      { rotulo: "100 g", preco: 109.90 }
    ],
    selos: [SELOS.parabenos, SELOS.derma, SELOS.cruelty],
    comoUsar: [
      "Depois do sérum, pegue uma pequena quantidade do creme.",
      "Espalhe no rosto e no pescoço com movimentos suaves.",
      "Use manhã e noite; de dia, finalize com protetor solar."
    ],
    beneficios: ["Hidratação intensa", "Deixa a pele macia", "Boa base para a maquiagem"],
    avaliacoes: avaliar("skincare", [90, 82, 80, 92])
  },

  limpeza: {
    nome: "Gel de Limpeza",
    categoria: { nome: "Skincare", ancora: "skincare" },
    imagem: "imagem/produtos/limpeza.png",
    descricao: "Gel suave que remove a oleosidade e as impurezas sem ressecar. É o primeiro passo da rotina.",
    opcao: "Tamanho",
    opcoes: [
      { rotulo: "100 ml", preco: 39.90 },
      { rotulo: "200 ml", preco: 64.90 }
    ],
    selos: [SELOS.vegano, SELOS.parabenos, SELOS.cruelty],
    comoUsar: [
      "Molhe o rosto com água morna.",
      "Massageie o gel por cerca de 30 segundos.",
      "Enxágue bem e seque com toques leves."
    ],
    beneficios: ["Limpeza profunda e suave", "Não repuxa a pele", "Ótimo para pele oleosa ou mista"],
    avaliacoes: avaliar("skincare", [84, 90, 91, 96])
  },

  sombra: {
    nome: "Paleta de Sombra",
    categoria: { nome: "Maquiagem", ancora: "maquiagem" },
    imagem: "imagem/produtos/sombra.png",
    descricao: "Paleta de sombras com acabamento brilhante em tons de azul noturno, fácil de esfumar e de longa duração.",
    opcao: "Tom",
    opcoes: [
      { rotulo: "Azul noturno", preco: 90.90 },
      { rotulo: "Rosé", preco: 90.90 }
    ],
    selos: [SELOS.cruelty, SELOS.derma],
    comoUsar: [
      "Prepare as pálpebras com um primer ou um pouco de corretivo.",
      "Aplique a sombra com um pincel macio.",
      "Esfume as bordas para um acabamento natural."
    ],
    beneficios: ["Cor intensa e brilho marcante", "Fácil de esfumar", "Dura o dia todo"],
    avaliacoes: avaliar("maquiagem", [91, 86, 84, 88])
  },

  batom: {
    nome: "Batom Cremoso",
    categoria: { nome: "Maquiagem", ancora: "maquiagem" },
    imagem: "imagem/produtos/batom.png",
    descricao: "Batom de textura cremosa e confortável, com cor vibrante e acabamento acetinado.",
    opcao: "Tom",
    opcoes: [
      { rotulo: "Rosa cereja", preco: 49.90 },
      { rotulo: "Nude rosado", preco: 49.90 },
      { rotulo: "Vermelho clássico", preco: 49.90 }
    ],
    selos: [SELOS.vegano, SELOS.cruelty],
    comoUsar: [
      "Hidrate os lábios antes da aplicação.",
      "Aplique direto do bastão, do centro para as bordas.",
      "Retoque ao longo do dia, se quiser."
    ],
    beneficios: ["Confortável nos lábios", "Cor intensa em uma passada", "Acabamento acetinado"],
    avaliacoes: avaliar("maquiagem", [89, 80, 90, 94])
  },

  base: {
    nome: "Base Líquida",
    categoria: { nome: "Maquiagem", ancora: "maquiagem" },
    imagem: "imagem/produtos/base.png",
    descricao: "Base líquida de cobertura média, que uniformiza o tom da pele com um acabamento leve e natural.",
    opcao: "Tom",
    opcoes: [
      { rotulo: "Claro", preco: 79.90 },
      { rotulo: "Médio", preco: 79.90 },
      { rotulo: "Escuro", preco: 79.90 }
    ],
    selos: [SELOS.parabenos, SELOS.derma, SELOS.cruelty],
    comoUsar: [
      "Aplique o hidratante e espere alguns segundos.",
      "Distribua a base com esponja ou pincel.",
      "Selar com pó translúcido, se preferir."
    ],
    beneficios: ["Cobertura média e modulável", "Acabamento natural", "Não pesa na pele"],
    avaliacoes: avaliar("maquiagem", [86, 83, 88, 87])
  },

  "kit-cuidados": {
    nome: "Kit de Cuidados",
    categoria: { nome: "Kits", ancora: "kits" },
    imagem: "imagem/produtos/kit2.png",
    descricao: "Reúne os essenciais da rotina de skincare em um só kit: limpar, tratar e hidratar, com economia.",
    opcao: "Versão",
    opcoes: [
      { rotulo: "Pele seca", preco: 129.90 },
      { rotulo: "Pele oleosa", preco: 129.90 }
    ],
    selos: [SELOS.vegano, SELOS.parabenos, SELOS.derma],
    comoUsar: [
      "Comece pelo gel de limpeza.",
      "Aplique o sérum e depois o creme.",
      "Mantenha a rotina de manhã e à noite."
    ],
    beneficios: ["Rotina completa em um kit", "Mais barato que comprar separado", "Pronto para presentear"],
    avaliacoes: avaliar("kits", [90, 93, 88, 96])
  },

  "kit-presente": {
    nome: "Kit Presente",
    categoria: { nome: "Kits", ancora: "kits" },
    imagem: "imagem/produtos/kit1.png",
    descricao: "Seleção de produtos Magnólia em uma caixa especial, pensada para presentear quem você ama.",
    opcao: "Versão",
    opcoes: [
      { rotulo: "Caixa presente", preco: 159.90 },
      { rotulo: "Caixa presente premium", preco: 199.90 }
    ],
    selos: [SELOS.cruelty, SELOS.derma],
    comoUsar: [
      "Abra a caixa e confira os produtos.",
      "Cada item traz as instruções de uso na embalagem.",
      "Se for presente, deixe a caixa fechada."
    ],
    beneficios: ["Embalagem pronta para presente", "Produtos mais queridos da marca", "Ótimo custo-benefício"],
    avaliacoes: avaliar("kits", [94, 92, 97, 90])
  },

  shampoo: {
    nome: "Shampoo Nutritivo",
    categoria: { nome: "Cabelos", ancora: "cabelos" },
    imagem: "imagem/produtos/shampoo.png",
    descricao: "Shampoo que limpa com suavidade e nutre os fios, deixando o cabelo macio e com brilho.",
    opcao: "Tamanho",
    opcoes: [
      { rotulo: "250 ml", preco: 44.90 },
      { rotulo: "500 ml", preco: 74.90 }
    ],
    selos: [SELOS.vegano, SELOS.parabenos, SELOS.natural],
    comoUsar: [
      "Molhe bem os cabelos.",
      "Aplique o shampoo no couro cabeludo e massageie.",
      "Enxágue completamente."
    ],
    beneficios: ["Limpeza suave", "Nutrição dos fios", "Deixa o cabelo macio"],
    avaliacoes: avaliar("cabelos", [88, 85, 90, 93])
  },

  mascara: {
    nome: "Máscara Capilar",
    categoria: { nome: "Cabelos", ancora: "cabelos" },
    imagem: "imagem/produtos/mascara.png",
    descricao: "Máscara de tratamento que repõe a hidratação e a maciez dos fios ressecados.",
    opcao: "Tamanho",
    opcoes: [
      { rotulo: "250 g", preco: 59.90 },
      { rotulo: "500 g", preco: 99.90 }
    ],
    selos: [SELOS.vegano, SELOS.cruelty],
    comoUsar: [
      "Depois do shampoo, retire o excesso de água.",
      "Aplique do comprimento às pontas.",
      "Deixe agir por 5 minutos e enxágue."
    ],
    beneficios: ["Hidratação profunda", "Reduz o frizz", "Mais brilho e maciez"],
    avaliacoes: avaliar("cabelos", [93, 90, 91, 89])
  },

  leavein: {
    nome: "Leave-in",
    categoria: { nome: "Cabelos", ancora: "cabelos" },
    imagem: "imagem/produtos/leavein.png",
    descricao: "Leave-in leve, sem enxágue, que protege os fios, facilita o pentear e controla o volume.",
    opcao: "Tamanho",
    opcoes: [
      { rotulo: "150 ml", preco: 49.90 },
      { rotulo: "300 ml", preco: 79.90 }
    ],
    selos: [SELOS.parabenos, SELOS.natural],
    comoUsar: [
      "Com o cabelo úmido, aplique pelo comprimento.",
      "Penteie para distribuir o produto.",
      "Seque ou deixe secar naturalmente."
    ],
    beneficios: ["Não pesa nos fios", "Facilita o pentear", "Protege contra o calor"],
    avaliacoes: avaliar("cabelos", [87, 92, 89, 91])
  }
};
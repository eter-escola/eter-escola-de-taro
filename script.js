
// ==========================================
// CONEXÃO COM O SUPABASE
// ==========================================

const SUPABASE_URL = "https://rpczkzbarchvomctltfx.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_sXUCUTl8eEdAoPXdVaAcqQ_m0R8pRZI";

const clienteSupabase = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);


// ==========================================
// IDENTIFICAÇÃO DOS 22 ARCANOS MAIORES
// ==========================================

const arcanosMaiores = [
  { numero: 0, nome: "O Louco" },
  { numero: 1, nome: "O Mago" },
  { numero: 2, nome: "A Sacerdotisa" },
  { numero: 3, nome: "A Imperatriz" },
  { numero: 4, nome: "O Imperador" },
  { numero: 5, nome: "O Hierofante" },
  { numero: 6, nome: "Os Enamorados" },
  { numero: 7, nome: "O Carro" },
  { numero: 8, nome: "A Força" },
  { numero: 9, nome: "O Eremita" },
  { numero: 10, nome: "A Roda da Fortuna" },
  { numero: 11, nome: "A Justiça" },
  { numero: 12, nome: "O Enforcado" },
  { numero: 13, nome: "A Morte" },
  { numero: 14, nome: "A Temperança" },
  { numero: 15, nome: "O Diabo" },
  { numero: 16, nome: "A Torre" },
  { numero: 17, nome: "A Estrela" },
  { numero: 18, nome: "A Lua" },
  { numero: 19, nome: "O Sol" },
  { numero: 20, nome: "O Julgamento" },
  { numero: 21, nome: "O Mundo" }
];


// ==========================================
// IDENTIFICAÇÃO DOS 56 ARCANOS MENORES
// ==========================================

const naipesArcanosMenores = {
  Paus: [
    "Ás de Paus", "Dois de Paus", "Três de Paus",
    "Quatro de Paus", "Cinco de Paus", "Seis de Paus",
    "Sete de Paus", "Oito de Paus", "Nove de Paus",
    "Dez de Paus", "Pajem de Paus", "Cavaleiro de Paus",
    "Rainha de Paus", "Rei de Paus"
  ],

  Copas: [
    "Ás de Copas", "Dois de Copas", "Três de Copas",
    "Quatro de Copas", "Cinco de Copas", "Seis de Copas",
    "Sete de Copas", "Oito de Copas", "Nove de Copas",
    "Dez de Copas", "Pajem de Copas", "Cavaleiro de Copas",
    "Rainha de Copas", "Rei de Copas"
  ],

  Espadas: [
    "Ás de Espadas", "Dois de Espadas", "Três de Espadas",
    "Quatro de Espadas", "Cinco de Espadas", "Seis de Espadas",
    "Sete de Espadas", "Oito de Espadas", "Nove de Espadas",
    "Dez de Espadas", "Pajem de Espadas", "Cavaleiro de Espadas",
    "Rainha de Espadas", "Rei de Espadas"
  ],

  Ouros: [
    "Ás de Ouros", "Dois de Ouros", "Três de Ouros",
    "Quatro de Ouros", "Cinco de Ouros", "Seis de Ouros",
    "Sete de Ouros", "Oito de Ouros", "Nove de Ouros",
    "Dez de Ouros", "Pajem de Ouros", "Cavaleiro de Ouros",
    "Rainha de Ouros", "Rei de Ouros"
  ]
};


// ==========================================
// ESTADO ATUAL DA BIBLIOTECA
// ==========================================

let tipoBibliotecaAtual = "maiores";
let naipeAtual = "Paus";
let indiceCartaAtual = 0;


// ==========================================
// ESTADO DA METODOLOGIA DE TIRAGEM
// ==========================================

let aulasMetodologia = [];
let indiceAulaMetodologiaAtual = 0;


// ==========================================
// CONTROLE DAS TELAS
// ==========================================

function mostrarTela(tela) {

  const secoesPublicas = [
    "inicio",
    "sobre",
    "curso",
    "cartas"
  ];

  const telasInternas = [
    "login",
    "cadastro",
    "pagamento",
    "aluno",
    "arcanos-maiores",
    "aula-carta",
    "metodologia",
    "aula-metodologia"
  ];

  secoesPublicas.forEach(function(id) {

    const elemento = document.getElementById(id);

    if (elemento) {

      if (tela === "inicio") {
        elemento.hidden = false;
      } else {
        elemento.hidden = tela !== id;
      }

    }

  });

  telasInternas.forEach(function(nome) {

    const elemento = document.getElementById("tela-" + nome);

    if (elemento) {
      elemento.hidden = tela !== nome;
    }

  });

  window.scrollTo({
    top: 0,
    behavior: "auto"
  });

}


// ==========================================
// VERIFICAR SE O ALUNO PAGOU
// ==========================================

async function verificarAcesso() {

  const {
    data: sessaoData,
    error: erroSessao
  } = await clienteSupabase.auth.getSession();

  if (erroSessao) {
    throw erroSessao;
  }

  if (!sessaoData.session) {
    return false;
  }

  const {
    data,
    error
  } = await clienteSupabase.rpc(
    "verificar_acesso_curso"
  );

  if (error) {

    console.error(
      "Erro ao verificar pagamento:",
      error
    );

    throw new Error(
      "Não foi possível verificar seu pagamento."
    );

  }

  return data === true;

}


// ==========================================
// ENTRAR NA CONTA
// ==========================================

function entrar() {
  mostrarTela("login");
}


// ==========================================
// CADASTRO DO ALUNO
// ==========================================

async function fazerCadastro(event) {

  event.preventDefault();

  const nome = document
    .getElementById("cadastro-nome")
    .value.trim();

  const nascimento = document
    .getElementById("cadastro-nascimento")
    .value;

  const cpf = document
    .getElementById("cadastro-cpf")
    .value.trim();

  const email = document
    .getElementById("cadastro-email")
    .value.trim();

  const telefone = document
    .getElementById("cadastro-telefone")
    .value.trim();

  const senha = document
    .getElementById("cadastro-senha")
    .value;

  const confirmacao = document
    .getElementById("cadastro-confirmacao")
    .value;

  if (
    !nome ||
    !nascimento ||
    !cpf ||
    !email ||
    !telefone ||
    !senha
  ) {

    alert("Preencha todos os campos.");
    return false;

  }

  if (senha.length < 8) {

    alert(
      "Sua senha precisa ter pelo menos 8 caracteres."
    );

    return false;

  }

  if (senha !== confirmacao) {

    alert(
      "As senhas não são iguais. Confira e tente novamente."
    );

    return false;

  }

  try {

    const {
      data,
      error
    } = await clienteSupabase.auth.signUp({

      email: email,

      password: senha,

      options: {

        data: {
          nome_completo: nome,
          data_nascimento: nascimento,
          cpf: cpf,
          telefone: telefone
        },

        emailRedirectTo: window.location.origin

      }

    });

    if (error) {
      throw error;
    }

    if (data.session) {

      alert(
        "Cadastro realizado com sucesso! Agora vamos continuar com o pagamento."
      );

      mostrarTela("pagamento");

    } else {

      alert(
        "Cadastro realizado! Enviamos um e-mail de confirmação para " +
        email +
        ". Confirme seu e-mail antes de entrar."
      );

      mostrarTela("login");

    }

  } catch (error) {

    console.error(
      "Erro no cadastro:",
      error
    );

    alert(
      "Não foi possível realizar o cadastro: " +
      error.message
    );

  }

  return false;

}


// ==========================================
// LOGIN DO ALUNO
// ==========================================

async function fazerLogin(event) {

  event.preventDefault();

  const email = document
    .getElementById("login-email")
    .value.trim();

  const senha = document
    .getElementById("login-senha")
    .value;

  if (!email || !senha) {

    alert("Digite seu e-mail e sua senha.");
    return false;

  }

  try {

    const {
      error
    } = await clienteSupabase.auth.signInWithPassword({

      email: email,
      password: senha

    });

    if (error) {
      throw error;
    }

    const temAcesso = await verificarAcesso();

    if (temAcesso) {

      alert(
        "Login realizado! Pagamento aprovado. Bem-vindo ao Curso Éter!"
      );

      mostrarTela("aluno");

    } else {

      alert(
        "Login realizado! Ainda não encontramos um pagamento aprovado. Vamos continuar com o pagamento."
      );

      mostrarTela("pagamento");

    }

  } catch (error) {

    console.error(
      "Erro no login:",
      error
    );

    alert(
      "Não foi possível verificar sua conta: " +
      error.message
    );

  }

  return false;

}


// ==========================================
// PAGAMENTO PELO MERCADO PAGO
// ==========================================

async function iniciarPagamento() {

  const opcao = document.querySelector(
    'input[name="pagamento"]:checked'
  );

  if (!opcao) {

    alert(
      "Escolha Pix ou cartão de crédito para continuar."
    );

    return;

  }

  try {

    const {
      data: sessaoData
    } = await clienteSupabase.auth.getSession();

    const sessao = sessaoData.session;

    if (!sessao) {

      alert(
        "Sua sessão expirou. Entre novamente na sua conta."
      );

      mostrarTela("login");
      return;

    }

    alert(
      "Estamos preparando seu pagamento. Aguarde..."
    );

    const {
      data,
      error
    } = await clienteSupabase.functions.invoke(
      "criar-pagamento",
      {
        method: "POST"
      }
    );

    if (error) {

      console.error(
        "Erro ao chamar criar-pagamento:",
        error
      );

      throw new Error(
        "Não foi possível iniciar o pagamento. Tente novamente."
      );

    }

    if (!data || !data.checkout_url) {

      console.error(
        "Resposta recebida:",
        data
      );

      throw new Error(
        "O Mercado Pago não retornou o endereço do pagamento."
      );

    }

    window.location.href = data.checkout_url;

  } catch (error) {

    console.error(
      "Erro no pagamento:",
      error
    );

    alert(
      error.message ||
      "Ocorreu um erro ao iniciar o pagamento."
    );

  }

}


// ==========================================
// ACESSO AO CURSO
// ==========================================

async function abrirCurso() {

  try {

    const temAcesso = await verificarAcesso();

    mostrarTela(
      temAcesso ? "aluno" : "login"
    );

  } catch (error) {

    alert(error.message);
    mostrarTela("login");

  }

}


async function abrirAulas() {

  try {

    const temAcesso = await verificarAcesso();

    if (!temAcesso) {

      alert(
        "Seu acesso ainda não foi liberado. É necessário ter um pagamento aprovado."
      );

      mostrarTela("pagamento");
      return;

    }

    await abrirCartas("maiores");

  } catch (error) {

    alert(error.message);
    mostrarTela("login");

  }

}


// ==========================================
// FUNÇÕES AUXILIARES DA BIBLIOTECA
// ==========================================

function obterCartasAtuais() {

  if (tipoBibliotecaAtual === "maiores") {
    return arcanosMaiores;
  }

  return (
    naipesArcanosMenores[naipeAtual] || []
  ).map(function(nome, indice) {

    return {
      numero: indice + 1,
      nome: nome,
      naipe: naipeAtual
    };

  });

}


function atualizarTituloBiblioteca(texto) {

  const tela = document.getElementById(
    "tela-arcanos-maiores"
  );

  if (!tela) {
    return;
  }

  const titulo = tela.querySelector("h1, h2");

  if (titulo) {
    titulo.textContent = texto;
  }

}


function criarBotaoNavegacao(
  texto,
  aoClicar,
  classe
) {

  const botao = document.createElement("button");

  botao.type = "button";
  botao.textContent = texto;

  if (classe) {
    botao.className = classe;
  }

  botao.addEventListener(
    "click",
    aoClicar
  );

  return botao;

}


// ==========================================
// CRIAR A GALERIA DOS ARCANOS MAIORES
// ==========================================

function renderizarArcanosMaiores() {

  const galeria = document.getElementById(
    "galeria-arcanos-maiores"
  );

  if (!galeria) {

    console.error(
      "Não encontrei o elemento galeria-arcanos-maiores no HTML."
    );

    alert(
      "Não foi possível encontrar a área da biblioteca no site."
    );

    return;

  }

  galeria.replaceChildren();

  atualizarTituloBiblioteca(
    "Os 22 Arcanos Maiores"
  );

  galeria.appendChild(
    criarBotaoNavegacao(
      "Ver os 56 Arcanos Menores →",

      function() {
        abrirCartas("menores");
      },

      "botao-navegar-biblioteca"
    )
  );

  arcanosMaiores.forEach(function(carta, indice) {

    const artigo = document.createElement("article");
    artigo.className = "carta-card";

    const numero = document.createElement("span");
    numero.className = "sobretitulo";
    numero.textContent = "ARCANO " + carta.numero;

    const titulo = document.createElement("h3");
    titulo.textContent = carta.nome;

    const botao = criarBotaoNavegacao(
      "Estudar esta carta →",

      function() {
        abrirAulaCarta(indice);
      }
    );

    artigo.append(
      numero,
      titulo,
      botao
    );

    galeria.appendChild(artigo);

  });

}


// ==========================================
// CRIAR A SELEÇÃO DOS NAIPES
// ==========================================

function renderizarSelecaoDeNaipes(galeria) {

  const seletor = document.createElement("div");
  seletor.className = "seletor-naipes";

  const titulo = document.createElement("h3");
  titulo.textContent = "Escolha um naipe";

  seletor.appendChild(titulo);

  Object.keys(naipesArcanosMenores).forEach(function(naipe) {

    const botao = criarBotaoNavegacao(
      naipe,

      function() {

        naipeAtual = naipe;
        renderizarArcanosMenores();

      },

      "botao-naipe"
    );

    if (naipe === naipeAtual) {
      botao.classList.add("ativo");
    }

    seletor.appendChild(botao);

  });

  galeria.appendChild(seletor);

}


// ==========================================
// CRIAR A BIBLIOTECA DOS ARCANOS MENORES
// ==========================================

function renderizarArcanosMenores() {

  const galeria = document.getElementById(
    "galeria-arcanos-maiores"
  );

  if (!galeria) {

    console.error(
      "Não encontrei o elemento galeria-arcanos-maiores no HTML."
    );

    alert(
      "Não foi possível encontrar a área da biblioteca no site."
    );

    return;

  }

  galeria.replaceChildren();

  atualizarTituloBiblioteca(
    "Os 56 Arcanos Menores"
  );

  galeria.appendChild(
    criarBotaoNavegacao(
      "← Ver os 22 Arcanos Maiores",

      function() {
        abrirCartas("maiores");
      },

      "botao-navegar-biblioteca"
    )
  );

  renderizarSelecaoDeNaipes(galeria);

  const subtituloNaipe = document.createElement("h3");

  subtituloNaipe.className = "titulo-naipe";
  subtituloNaipe.textContent = "Naipe de " + naipeAtual;

  galeria.appendChild(subtituloNaipe);

  const grade = document.createElement("div");

  grade.className = "galeria-menores";
  grade.style.display = "grid";

  grade.style.gridTemplateColumns =
    "repeat(auto-fit, minmax(210px, 1fr))";

  grade.style.gap = "20px";

  const cartas = obterCartasAtuais();

  cartas.forEach(function(carta, indice) {

    const artigo = document.createElement("article");
    artigo.className = "carta-card";

    const numero = document.createElement("span");

    numero.className = "sobretitulo";

    numero.textContent =
      "ARCANO MENOR " + carta.numero;

    const titulo = document.createElement("h3");

    titulo.textContent = carta.nome;

    const botao = criarBotaoNavegacao(
      "Estudar esta carta →",

      function() {
        abrirAulaCarta(indice);
      }
    );

    artigo.append(
      numero,
      titulo,
      botao
    );

    grade.appendChild(artigo);

  });

  galeria.appendChild(grade);

  const voltar = criarBotaoNavegacao(
    "← Voltar à área do aluno",

    function() {
      mostrarTela("aluno");
    },

    "botao-voltar-biblioteca"
  );

  galeria.appendChild(voltar);

}


// ==========================================
// ABRIR A BIBLIOTECA
// ==========================================

async function abrirCartas(tipo) {

  try {

    const temAcesso = await verificarAcesso();

    if (!temAcesso) {

      alert(
        "A biblioteca será liberada após a confirmação do pagamento."
      );

      mostrarTela("pagamento");
      return;

    }

    const tipoAnterior = tipoBibliotecaAtual;

    tipoBibliotecaAtual =
      tipo === "menores" ? "menores" : "maiores";

    if (
      tipoBibliotecaAtual === "menores" &&
      tipoAnterior !== "menores"
    ) {

      naipeAtual = "Paus";

    }

    if (tipoBibliotecaAtual === "menores") {

      renderizarArcanosMenores();

    } else {

      renderizarArcanosMaiores();

    }

    mostrarTela("arcanos-maiores");

  } catch (error) {

    console.error(
      "Erro ao abrir biblioteca:",
      error
    );

    alert(error.message);
    mostrarTela("login");

  }

}


// ==========================================
// CARREGAR A AULA DE UMA CARTA
// ==========================================

async function abrirAulaCarta(indice) {

  try {

    const temAcesso = await verificarAcesso();

    if (!temAcesso) {

      alert(
        "É necessário ter um pagamento aprovado para acessar as aulas."
      );

      mostrarTela("pagamento");
      return;

    }

    const cartas = obterCartasAtuais();
    const carta = cartas[indice];

    if (!carta) {

      alert(
        "Não foi possível localizar essa carta."
      );

      return;

    }

    indiceCartaAtual = indice;

    let consulta;

    if (tipoBibliotecaAtual === "menores") {

      consulta = clienteSupabase
        .from("aulas_arcanos_menores")
        .select(
          "numero,naipe,nome,introducao,significado_geral,amor,trabalho,financas,positivo,desafio,interpretacao,conselho,invertida"
        )
        .eq("naipe", carta.naipe)
        .eq("numero", carta.numero);

    } else {

      consulta = clienteSupabase
        .from("aulas_arcanos")
        .select(
          "numero,nome,imagem,introducao,significado_geral,amor,trabalho,financas,positivo,desafio,interpretacao,conselho,invertida"
        )
        .eq("numero", carta.numero);

    }

    const {
      data,
      error
    } = await consulta.maybeSingle();

    if (error) {

      console.error(
        "Erro ao carregar aula:",
        error
      );

      throw new Error(
        "Não foi possível carregar a aula desta carta."
      );

    }

    if (!data) {

      alert(
        "O conteúdo desta aula ainda não foi encontrado."
      );

      return;

    }

    mostrarConteudoAula(data, carta);

    mostrarTela("aula-carta");

  } catch (error) {

    console.error(
      "Erro ao abrir aula:",
      error
    );

    alert(error.message);

  }

}


// ==========================================
// FORMATAR CONTEÚDO DAS AULAS
// TÍTULOS, NEGRITOS, LISTAS E DIAGRAMAS
// ==========================================

function adicionarParagrafos(container, texto) {

  if (!texto) return;

  // Adiciona os estilos dos diagramas apenas uma vez.

  if (!document.getElementById("estilos-diagramas-tiragem")) {

    const estilo = document.createElement("style");

    estilo.id = "estilos-diagramas-tiragem";

    estilo.textContent = `
      .diagrama-tiragem {
        width: 100%;
        max-width: 560px;
        margin: 24px auto 30px;
        padding: 24px 16px;
        background: #f3f9ff;
        border: 1px solid #d9e8f5;
        border-radius: 14px;
        box-sizing: border-box;
      }

      .diagrama-linha {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 12px;
        margin: 12px 0;
        min-height: 76px;
      }

      .diagrama-carta {
        width: 58px;
        height: 76px;
        flex: 0 0 58px;
        display: flex;
        justify-content: center;
        align-items: center;
        background: #ffffff;
        border: 1px solid #d6b46a;
        border-radius: 8px;
        color: #315777;
        font-family: 'Cinzel', serif;
        font-size: 24px;
        font-weight: 600;
        box-shadow: 0 3px 8px rgba(49, 87, 119, 0.08);
        box-sizing: border-box;
      }

      .diagrama-cruz-celta {
        display: grid;
        grid-template-columns: repeat(6, minmax(0, 1fr));
        grid-template-rows: repeat(5, 76px);
        gap: 9px;
        align-items: center;
        justify-items: center;
        max-width: 510px;
        margin: 24px auto 30px;
        padding: 18px 10px;
        background: #f3f9ff;
        border: 1px solid #d9e8f5;
        border-radius: 14px;
        box-sizing: border-box;
      }

      .diagrama-cruz-celta .diagrama-carta {
        width: 100%;
        max-width: 58px;
        min-width: 0;
      }

      @media (max-width: 480px) {

        .diagrama-tiragem {
          padding: 16px 8px;
        }

        .diagrama-linha {
          gap: 7px;
          min-height: 66px;
        }

        .diagrama-carta {
          width: 48px;
          height: 66px;
          flex-basis: 48px;
          font-size: 21px;
        }

        .diagrama-cruz-celta {
          grid-template-rows: repeat(5, 66px);
          gap: 5px;
          padding: 12px 5px;
        }

      }
    `;

    document.head.appendChild(estilo);

  }

  const linhas = String(texto)
    .replace(/\r\n/g, "\n")
    .trim()
    .split("\n");

  let listaAtual = null;

  function encerrarLista() {

    if (listaAtual) {
      container.appendChild(listaAtual);
      listaAtual = null;
    }

  }

  // Formata textos em negrito.

  function formatarTexto(elemento, conteudo) {

    const partes = conteudo.split(/(\*\*.*?\*\*)/g);

    partes.forEach(function(parte) {

      if (parte.startsWith("**") && parte.endsWith("**")) {

        const negrito = document.createElement("strong");

        negrito.textContent = parte.slice(2, -2);

        elemento.appendChild(negrito);

      } else {

        elemento.appendChild(
          document.createTextNode(parte)
        );

      }

    });

  }

  // Reconhece linhas com números entre colchetes.

  function ehLinhaDeDiagrama(linha) {

    return /^\s*\[\d+\](?:\s+\[\d+\])*\s*$/.test(linha);

  }

  // Cria cada quadrinho numerado.

  function criarCartaDiagrama(numero) {

    const carta = document.createElement("div");

    carta.className = "diagrama-carta";
    carta.textContent = numero;

    return carta;

  }

  // Monta o diagrama da tiragem.

  function criarDiagrama(linhasDiagrama) {

    const numeros = linhasDiagrama
      .flat()
      .map(Number);

    const total = numeros.length;

    const diagrama = document.createElement("div");

    diagrama.className = "diagrama-tiragem";

    // Cruz Celta com dez cartas.

    if (total === 10) {

      diagrama.classList.add("diagrama-cruz-celta");

      const posicoes = {
        3: [1, 2],
        5: [2, 1],
        1: [2, 2],
        6: [2, 3],
        10: [2, 6],
        2: [3, 2],
        4: [3, 3],
        7: [3, 6],
        8: [4, 6],
        9: [5, 6]
      };

      numeros.forEach(function(numero) {

        const carta = criarCartaDiagrama(numero);

        const posicao = posicoes[numero];

        if (posicao) {

          carta.style.gridRow = posicao[0];
          carta.style.gridColumn = posicao[1];

        }

        diagrama.appendChild(carta);

      });

      return diagrama;

    }

    // Demais tiragens: respeita as linhas originais.

    linhasDiagrama.forEach(function(linhaNumeros) {

      const linha = document.createElement("div");

      linha.className = "diagrama-linha";

      linhaNumeros.forEach(function(numero) {

        linha.appendChild(
          criarCartaDiagrama(numero)
        );

      });

      diagrama.appendChild(linha);

    });

    return diagrama;

  }

  // Interpreta cada linha do conteúdo.

  let i = 0;

  while (i < linhas.length) {

    const linha = linhas[i];
    const textoLinha = linha.trim();

    if (!textoLinha) {

      encerrarLista();
      i++;
      continue;

    }

    // Detecta os diagramas.

    if (ehLinhaDeDiagrama(linha)) {

      encerrarLista();

      const linhasDiagrama = [];

      while (i < linhas.length) {

        if (ehLinhaDeDiagrama(linhas[i])) {

          const numeros = linhas[i]
            .match(/\d+/g)
            .map(Number);

          linhasDiagrama.push(numeros);

          i++;

          continue;

        }

        if (
          !linhas[i].trim() &&
          i + 1 < linhas.length &&
          ehLinhaDeDiagrama(linhas[i + 1])
        ) {

          i++;
          continue;

        }

        break;

      }

      container.appendChild(
        criarDiagrama(linhasDiagrama)
      );

      continue;

    }

    // Títulos principais.

    if (textoLinha.startsWith("## ")) {

      encerrarLista();

      const titulo = document.createElement("h3");

      formatarTexto(
        titulo,
        textoLinha.replace(/^##\s+/, "")
      );

      container.appendChild(titulo);

      i++;
      continue;

    }

    // Subtítulos.

    if (textoLinha.startsWith("### ")) {

      encerrarLista();

      const titulo = document.createElement("h4");

      formatarTexto(
        titulo,
        textoLinha.replace(/^###\s+/, "")
      );

      container.appendChild(titulo);

      i++;
      continue;

    }

    // Listas.

    if (textoLinha.startsWith("- ")) {

      if (!listaAtual) {
        listaAtual = document.createElement("ul");
      }

      const item = document.createElement("li");

      formatarTexto(
        item,
        textoLinha.replace(/^-\s+/, "")
      );

      listaAtual.appendChild(item);

      i++;
      continue;

    }

    // Parágrafos normais.

    encerrarLista();

    const paragrafo = document.createElement("p");

    formatarTexto(paragrafo, textoLinha);

    container.appendChild(paragrafo);

    i++;

  }

  encerrarLista();

}


// ==========================================
// MOSTRAR O CONTEÚDO DA AULA
// ==========================================

function mostrarConteudoAula(dados, carta) {

  const titulo = document.getElementById(
    "aula-carta-titulo"
  );

  const introducao = document.getElementById(
    "aula-carta-introducao"
  );

  const areaImagem = document.getElementById(
    "aula-carta-imagem"
  );

  const conteudo = document.getElementById(
    "aula-carta-conteudo"
  );

  if (
    !titulo ||
    !introducao ||
    !areaImagem ||
    !conteudo
  ) {

    alert(
      "A estrutura da página da aula não foi encontrada no HTML."
    );

    return;

  }

  titulo.textContent = dados.nome || carta.nome;

  introducao.textContent = dados.introducao || "";

  areaImagem.replaceChildren();
  areaImagem.hidden = true;

  conteudo.replaceChildren();

  const secoes = [

    [
      "Significado geral",
      dados.significado_geral
    ],

    [
      "Amor",
      dados.amor
    ],

    [
      "Trabalho",
      dados.trabalho
    ],

    [
      "Finanças",
      dados.financas
    ],

    [
      "Aspectos positivos",
      dados.positivo
    ],

    [
      "Aspectos desafiadores",
      dados.desafio
    ],

    [
      "Interpretação nas leituras",
      dados.interpretacao
    ],

    [
      "Conselho da carta",
      dados.conselho
    ],

    [
      "Significado invertido",
      dados.invertida
    ]

  ];

  secoes.forEach(function(secao) {

    if (!secao[1]) {
      return;
    }

    const bloco = document.createElement("section");

    bloco.className = "aula-secao";

    const subtitulo = document.createElement("h3");

    subtitulo.textContent = secao[0];

    bloco.appendChild(subtitulo);

    adicionarParagrafos(
      bloco,
      secao[1]
    );

    conteudo.appendChild(bloco);

  });


  const cartas = obterCartasAtuais();

  const botaoAnterior = document.getElementById(
    "carta-anterior"
  );

  const botaoProxima = document.getElementById(
    "proxima-carta"
  );

  if (botaoAnterior) {

    botaoAnterior.disabled =
      indiceCartaAtual === 0;

  }

  if (botaoProxima) {

    botaoProxima.disabled =
      indiceCartaAtual === cartas.length - 1;

  }


  const botoesVoltarAula = document.querySelectorAll(
    "#tela-aula-carta .botao-voltar"
  );

  botoesVoltarAula.forEach(function(botao) {

    botao.onclick = function() {
      abrirCartas(tipoBibliotecaAtual);
    };

  });

}


// ==========================================
// NAVEGAÇÃO ENTRE AS CARTAS
// ==========================================

function navegarCarta(direcao) {

  const cartas = obterCartasAtuais();

  const novoIndice =
    indiceCartaAtual + direcao;

  if (
    novoIndice < 0 ||
    novoIndice >= cartas.length
  ) {

    return;

  }

  abrirAulaCarta(novoIndice);

}


// ==========================================
// BIBLIOTECA DA ÁREA DO ALUNO
// ==========================================

async function abrirBiblioteca() {

  try {

    const temAcesso = await verificarAcesso();

    if (!temAcesso) {

      alert(
        "A biblioteca será liberada após a confirmação do pagamento."
      );

      mostrarTela("pagamento");
      return;

    }

    await abrirCartas("maiores");

  } catch (error) {

    alert(error.message);
    mostrarTela("login");

  }

}


// ==========================================
// METODOLOGIA DE TIRAGEM
// ABRIR A BIBLIOTECA
// ==========================================

async function abrirMetodologia() {

  try {

    const temAcesso = await verificarAcesso();

    if (!temAcesso) {

      alert(
        "A Metodologia de Tiragem será liberada após a confirmação do pagamento."
      );

      mostrarTela("pagamento");
      return;

    }

    const lista = document.getElementById(
      "lista-aulas-metodologia"
    );

    if (!lista) {

      throw new Error(
        "Não foi encontrada a área de Metodologia no HTML."
      );

    }

    lista.replaceChildren();

    const carregando = document.createElement("p");

    carregando.textContent = "Carregando as aulas...";

    lista.appendChild(carregando);

    const {
      data,
      error
    } = await clienteSupabase
      .from("aulas_metodologia")
      .select(
        "id,numero,nome,introducao,conteudo,exemplo_pratico,exercicio,avaliacao,ordem"
      )
      .order("ordem", { ascending: true })
      .order("numero", { ascending: true });

    if (error) {

      console.error(
        "Erro ao buscar metodologia:",
        error
      );

      throw new Error(
        "Não foi possível carregar as aulas de metodologia."
      );

    }

    aulasMetodologia = data || [];

    lista.replaceChildren();

    if (aulasMetodologia.length === 0) {

      const mensagem = document.createElement("p");

      mensagem.textContent =
        "As aulas de Metodologia de Tiragem estão sendo preparadas. Em breve, novos conteúdos estarão disponíveis.";

      lista.appendChild(mensagem);

    } else {

      aulasMetodologia.forEach(function(aula, indice) {

        const artigo = document.createElement("article");

        artigo.className = "carta-card";

        const numero = document.createElement("span");

        numero.className = "sobretitulo";

        numero.textContent =
          "AULA " + String(aula.numero).padStart(2, "0");

        const titulo = document.createElement("h3");

        titulo.textContent = aula.nome;

        const botao = criarBotaoNavegacao(
          "ACESSAR AULA →",

          function() {
            abrirAulaMetodologia(indice);
          }
        );

        artigo.append(
          numero,
          titulo,
          botao
        );

        lista.appendChild(artigo);

      });

    }

    mostrarTela("metodologia");

  } catch (error) {

    console.error(
      "Erro ao abrir metodologia:",
      error
    );

    alert(error.message);

  }

}


// ==========================================
// METODOLOGIA DE TIRAGEM
// ABRIR UMA AULA
// ==========================================

async function abrirAulaMetodologia(indice) {

  try {

    const temAcesso = await verificarAcesso();

    if (!temAcesso) {

      alert(
        "É necessário ter um pagamento aprovado para acessar as aulas."
      );

      mostrarTela("pagamento");
      return;

    }

    const aula = aulasMetodologia[indice];

    if (!aula) {

      alert(
        "Não foi possível localizar esta aula."
      );

      return;

    }

    indiceAulaMetodologiaAtual = indice;

    const titulo = document.getElementById(
      "metodologia-aula-titulo"
    );

    const introducao = document.getElementById(
      "metodologia-aula-introducao"
    );

    const conteudo = document.getElementById(
      "metodologia-aula-conteudo"
    );

    if (!titulo || !introducao || !conteudo) {

      throw new Error(
        "Não foi encontrada a estrutura da aula de metodologia no HTML."
      );

    }

    titulo.textContent = aula.nome || "Aula de Metodologia";

    introducao.textContent = aula.introducao || "";

    conteudo.replaceChildren();

    const secoes = [

      [
        "Conteúdo da aula",
        aula.conteudo
      ],

      [
        "Exemplo prático",
        aula.exemplo_pratico
      ],

      [
        "Exercício de aprendizagem",
        aula.exercicio
      ],

      [
        "Avaliação",
        aula.avaliacao
      ]

    ];

    secoes.forEach(function(secao) {

      if (!secao[1]) {
        return;
      }

      const bloco = document.createElement("section");

      bloco.className = "aula-secao";

      const subtitulo = document.createElement("h3");

      subtitulo.textContent = secao[0];

      bloco.appendChild(subtitulo);

      adicionarParagrafos(
        bloco,
        secao[1]
      );

      conteudo.appendChild(bloco);

    });


    // Configura a navegação entre as aulas.

    const botaoAnterior = document.getElementById(
      "metodologia-aula-anterior"
    );

    const botaoProxima = document.getElementById(
      "metodologia-aula-proxima"
    );

    if (botaoAnterior) {

      botaoAnterior.disabled =
        indiceAulaMetodologiaAtual === 0;

      botaoAnterior.onclick = function() {
        navegarAulaMetodologia(-1);
      };

    }

    if (botaoProxima) {

      botaoProxima.disabled =
        indiceAulaMetodologiaAtual === aulasMetodologia.length - 1;

      botaoProxima.onclick = function() {
        navegarAulaMetodologia(1);
      };

    }

    mostrarTela("aula-metodologia");

  } catch (error) {

    console.error(
      "Erro ao abrir aula de metodologia:",
      error
    );

    alert(error.message);

  }

}


// ==========================================
// METODOLOGIA DE TIRAGEM
// NAVEGAR ENTRE AS AULAS
// ==========================================

function navegarAulaMetodologia(direcao) {

  const novoIndice =
    indiceAulaMetodologiaAtual + direcao;

  if (
    novoIndice < 0 ||
    novoIndice >= aulasMetodologia.length
  ) {

    return;

  }

  abrirAulaMetodologia(novoIndice);

}


// ==========================================
// METODOLOGIA DE TIRAGEM
// VOLTAR À BIBLIOTECA
// ==========================================

function voltarMetodologia() {

  abrirMetodologia();

}


// ==========================================
// SAIR DA CONTA
// ==========================================

async function sairDaConta() {

  const {
    error
  } = await clienteSupabase.auth.signOut();

  if (error) {

    alert(
      "Não foi possível sair da conta: " +
      error.message
    );

    return;

  }

  mostrarTela("inicio");

  alert(
    "Você saiu da sua conta."
  );

}


// ==========================================
// RETORNO DO MERCADO PAGO
// ==========================================

(async function verificarRetornoMercadoPago() {

  const parametros = new URLSearchParams(
    window.location.search
  );

  const status = parametros.get("pagamento");

  if (!status) return;

  if (status === "sucesso") {

    try {

      const temAcesso = await verificarAcesso();

      if (temAcesso) {

        mostrarTela("aluno");

      } else {

        mostrarTela("pagamento");

      }

    } catch (erro) {

      console.error(
        "Erro ao verificar pagamento:",
        erro
      );

      mostrarTela("pagamento");

    }

  } else {

    mostrarTela("pagamento");

  }

  parametros.delete("pagamento");

  const novaUrl =
    window.location.pathname +
    (parametros.toString() ? "?" + parametros.toString() : "") +
    window.location.hash;

  window.history.replaceState(
    {},
    document.title,
    novaUrl
  );

})();

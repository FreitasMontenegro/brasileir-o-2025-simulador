//CÓDIGO JAVASCRIPT

document.getElementById("btnSimular").addEventListener("click", () => {
  document.getElementById("telaSimulacao").style.display = "flex";
  inicializarTabela();
  gerarEventosEspeciais();
});

let historicoClassificacao = []; // guarda estado da tabela a cada rodada


let eventosEspeciais = {
  overReduzidoPermanente: [],
  overReduzidoTemporario: [],
  overAumentadoTemporario: [],
  overAumentadoPermanente: [],
  atacanteNerfado: null,
  meiasArtilheiros: []
};


const timesBrasileirao = [
  { id: "atmg", nome: "Atlético-MG", logo: "images/Atlético-MG sem estrela.png" },
  { id: "bahi", nome: "Bahia", logo: "images/Bahia.png" },
  { id: "bota", nome: "Botafogo", logo: "images/Botafogo.png" },
  { id: "cear", nome: "Ceará", logo: "images/Ceará.png" },
  { id: "crns", nome: "Corinthians", logo: "images/Corinthians.png" },
  { id: "cruz", nome: "Cruzeiro", logo: "images/Cruzeiro.png" },
  { id: "flam", nome: "Flamengo", logo: "images/Flamengo.png" },
  { id: "flum", nome: "Fluminense", logo: "images/Fluminense.png" },
  { id: "fort", nome: "Fortaleza", logo: "images/Fortaleza.png" },
  { id: "grem", nome: "Grêmio", logo: "images/Grêmio.png" },
  { id: "inte", nome: "Internacional", logo: "images/Internacional.png" },
  { id: "juve", nome: "Juventude", logo: "images/Juventude sem estrelas.png" },
  { id: "mira", nome: "Mirassol", logo: "images/Mirassol.png" },
  { id: "palm", nome: "Palmeiras", logo: "images/Palmeiras.png" },
  { id: "rbbr", nome: "Bragantino", logo: "images/Red Bull Bragantino.png" },
  { id: "sant", nome: "Santos", logo: "images/Santos.png" },
  { id: "spor", nome: "Sport", logo: "images/Sport.png" },
  { id: "spfc", nome: "São Paulo", logo: "images/São Paulo.png" },
  { id: "vasc", nome: "Vasco", logo: "images/Vasco da Gama.png" },
  { id: "vito", nome: "Vitória", logo: "images/Vitória.png" }
];

function inicializarTabela() {
  const corpo = document.getElementById("corpoTabela");
  corpo.innerHTML = "";
  timesBrasileirao.forEach((time, i) => {
    const linha = document.createElement("tr");
    linha.innerHTML = `
      <td>${i + 1}</td>
      <td><img src="${time.logo}" alt="${time.nome}" style="width:30px;"></td>
      <td>${time.nome}</td>
      <td><b>0</b></td>
      <td>0</td><td>0</td><td>0</td><td>0</td>
      <td>0</td><td>0</td><td>0</td>
    `;
    corpo.appendChild(linha);
  });
}

function mostrarRodada() {
  const jogosDiv = document.getElementById("jogosRodada");
  jogosDiv.innerHTML = "";

  const rodada = rodadas[rodadaAtual];
  rodada.forEach((jogo, i) => {
    const nomeCasa = jogo.timeCasa.nome;
    const nomeFora = jogo.timeFora.nome;
    const logoCasa = jogo.timeCasa.logo;
    const logoFora = jogo.timeFora.logo;
    const golsC = jogo.golsCasa ?? "-";
    const golsF = jogo.golsFora ?? "-";

    const div = document.createElement("div");
    div.className = "jogo-linha";
    div.innerHTML = `
      <div class="time">
        <img src="${logoCasa}" alt="${nomeCasa}" style="height:20px;">
        <span>${nomeCasa}</span>
      </div>
      <div class="placar">${golsC} x ${golsF}</div>
      <div class="time" style="justify-content: flex-end;">
        <span>${nomeFora}</span>
        <img src="${logoFora}" alt="${nomeFora}" style="height:20px;">
      </div>
    `;
    div.style.cursor = "pointer";
    div.onclick = () => mostrarDetalhesJogo(jogo);
    jogosDiv.appendChild(div);
  });

  document.getElementById("textoRodada").innerText = `Rodada ${rodadaAtual + 1}`;
}


function rodadaAnterior() {
  if (rodadaAtual > 0) {
    rodadaAtual--;
    mostrarRodada();
  }
}

function rodadaProxima() {
  if (rodadaAtual < rodadas.length - 1) {
    rodadaAtual++;
    mostrarRodada();
  }
}


function mostrarDetalhesJogo(jogo) {
  alert(
    `${jogo.timeCasa.nome} ${jogo.golsCasa ?? "-"} x ${jogo.golsFora ?? "-"} ${jogo.timeFora.nome}\n\n` +
    jogo.detalhes.map((d) => `⚽ ${d.minuto}' ${d.nome} (${d.time})`).join("\n")
  );
}


document.getElementById("btnSimular").addEventListener("click", () => {
  document.getElementById("telaSimulacao").style.display = "flex";
  inicializarTabela();
  gerarRodadas();
  mostrarRodada();
});



let rodadas = [];
let rodadaAtual = 0;

function gerarRodadas() {
  rodadas = [];
  const times = [...timesBrasileirao];

  // Validar se é par
  if (times.length % 2 !== 0) times.push({ nome: "Folga", id: -1 });

  const numRodadasTurno = times.length - 1;
  const jogosPorRodada = times.length / 2;

  // Turno
  for (let r = 0; r < numRodadasTurno; r++) {
    const rodada = [];

    for (let j = 0; j < jogosPorRodada; j++) {
      const mandante = times[j];
      const visitante = times[times.length - 1 - j];
      if (mandante.id !== -1 && visitante.id !== -1) {
        rodada.push({ timeCasa: mandante, timeFora: visitante, golsCasa: null, golsFora: null, detalhes: [], melhor: null });
      }
    }

    rodadas.push(rodada);

    // Rotacionar times (exceto o primeiro fixo)
    const fixo = times[0];
    const resto = times.slice(1);
    resto.unshift(resto.pop());
    times.splice(1, times.length - 1, ...resto);
  }

  // Returno (inverte mando)
  const turno = rodadas.slice();
  turno.forEach(rodada => {
    const rodadaReturno = rodada.map(jogo => ({
      timeCasa: jogo.timeFora,
      timeFora: jogo.timeCasa,
      golsCasa: null,
      golsFora: null,
      detalhes: [],
      melhor: null
    }));
    rodadas.push(rodadaReturno);
  });
}


function gerarEventosEspeciais() {
  const timesMediaBoa = timesBrasileirao.filter(t => {
    const jogadores = obterJogadoresDoTime(t.id);
    const over = calcularForca(jogadores, ["GOL", "LAT", "ZAG", "MEI", "ATA", "PTA"]);
    return over > 650; // ajustável
  });

  const timesRuins = timesBrasileirao.filter(t => {
    const jogadores = obterJogadoresDoTime(t.id);
    const over = calcularForca(jogadores, ["GOL", "LAT", "ZAG", "MEI", "ATA", "PTA"]);
    return over < 600;
  });

  const rodadaLimite = rodadas.length;

  // 1 time bom/médio com -5 overall todo campeonato
  eventosEspeciais.overReduzidoPermanente.push(escolherAleatorio(timesMediaBoa).id);

  // 2 a 3 times bons/médios com -10 over por 7 rodadas
  const aleatorios = embaralhar([...timesMediaBoa]).slice(0, Math.floor(Math.random() * 2) + 2);
  aleatorios.forEach(t => {
    const inicio = Math.floor(Math.random() * (rodadaLimite - 7));
    eventosEspeciais.overReduzidoTemporario.push({ id: t.id, inicio, fim: inicio + 6 });
  });

  // 1 ou 2 times ruins com +10 over por 7 rodadas
  embaralhar([...timesRuins]).slice(0, Math.floor(Math.random() * 2) + 1).forEach(t => {
    const inicio = Math.floor(Math.random() * (rodadaLimite - 7));
    eventosEspeciais.overAumentadoTemporario.push({ id: t.id, inicio, fim: inicio + 6 });
  });

  // meias ou pontas artilheiros (obrigatório)
  for (let i = 0; i < 3; i++) {
    const time = escolherAleatorio(timesBrasileirao);
    const jogadores = obterJogadoresDoTime(time.id);
    const meioOuPonta = jogadores.find(j => j.posicao === "MEI" || j.posicao === "PTA");
    if (meioOuPonta) eventosEspeciais.meiasArtilheiros.push(meioOuPonta.nome);
  }

  // OPCIONAIS (0 a 50%)
  if (Math.random() < 0.5) {
    const time = escolherAleatorio(timesRuins);
    eventosEspeciais.overAumentadoPermanente.push(time.id);
  }

  if (Math.random() < 0.5) {
    const time = escolherAleatorio(timesMediaBoa);
    eventosEspeciais.overReduzidoPermanente.push(time.id);
  }

  if (Math.random() < 0.5) {
    const time = escolherAleatorio(timesBrasileirao);
    const jogadores = obterJogadoresDoTime(time.id);
    const atacante = jogadores.find(j => j.posicao === "ATA");
    if (atacante) eventosEspeciais.atacanteNerfado = atacante.nome;
  }
}

function escolherAleatorio(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function embaralhar(arr) {
  return arr.sort(() => Math.random() - 0.5);
}


//fecha a div

  function fecharDiv(id) {
    document.getElementById(id).style.display = 'none';
  }

function calcularForcaPorPosicao(jogadores, posicoes) {
  return jogadores
    .filter(j => posicoes.includes(j.posicao))
    .reduce((soma, j) => soma + j.overall, 0);
}



function simularRodada() {
  const rodada = rodadas[rodadaAtual];

  rodada.forEach(jogo => {
    if (jogo.golsCasa !== null) return;

    const jogadoresCasa = obterJogadoresDoTime(jogo.timeCasa.id);
    const jogadoresFora = obterJogadoresDoTime(jogo.timeFora.id);

    const ataqueCasa = calcularForcaPorPosicao(jogadoresCasa, ["ATA", "PTA", "MEI"]);
    const defesaCasa = calcularForcaPorPosicao(jogadoresCasa, ["ZAG", "LAT", "GOL"]);
    const totalCasa = calcularForca(jogadoresCasa, ["GOL", "LAT", "ZAG", "MEI", "ATA", "PTA"]);

    const ataqueFora = calcularForcaPorPosicao(jogadoresFora, ["ATA", "PTA", "MEI"]);
    const defesaFora = calcularForcaPorPosicao(jogadoresFora, ["ZAG", "LAT", "GOL"]);
    const totalFora = calcularForca(jogadoresFora, ["GOL", "LAT", "ZAG", "MEI", "ATA", "PTA"]);

    const multiplicadorOverall = 40;
    const multiplicadorCasa = 20;

    const vantagemCasa = (totalCasa > totalFora ? multiplicadorOverall : 1);
    const vantagemFora = (totalFora > totalCasa ? multiplicadorOverall : 1);

    const pesoCasa = multiplicadorCasa * vantagemCasa;
    const pesoFora = 1 * vantagemFora;

    let mediaGolsCasa = (pesoCasa * ataqueCasa) / (defesaFora + 1) / 500;
    let mediaGolsFora = (pesoFora * ataqueFora) / (defesaCasa + 1) / 500;

    // Aumenta teto para reduzir 0x0
    mediaGolsCasa = Math.max(0, Math.min(mediaGolsCasa, 2.5));
    mediaGolsFora = Math.max(0, Math.min(mediaGolsFora, 2.5));

    let golsCasa = gerarNumeroDeGols(mediaGolsCasa);
    let golsFora = gerarNumeroDeGols(mediaGolsFora);

    // CORRETOR de 0x0 forçado
    // CORRETOR equilibrado para evitar excesso de empates
    if (golsCasa + golsFora === 0) {
      const chance = Math.random();
      if (chance < 0.1) {
        // mantém 0x0 (10%)
      } else if (chance < 0.4) {
        golsCasa = 1;
        golsFora = 1; // empate com gols (30%)
      } else {
        // vitória para quem tem mais ataque (60%)
        if (ataqueCasa > ataqueFora) golsCasa = 1;
        else if (ataqueFora > ataqueCasa) golsFora = 1;
        else Math.random() < 0.5 ? golsCasa = 1 : golsFora = 1;
      }
    }

        // Correção: aumentar chance de "ambos marcarem" para 15-20%
    const chanceAmbosMarcam = Math.random();
    if (
      (golsCasa === 0 && golsFora > 0 && chanceAmbosMarcam < 0.2 && ataqueCasa > 200) ||
      (golsFora === 0 && golsCasa > 0 && chanceAmbosMarcam < 0.2 && ataqueFora > 200)
    ) {
      if (golsCasa === 0) golsCasa = 1;
      if (golsFora === 0) golsFora = 1;
    }



    jogo.golsCasa = golsCasa;
    jogo.golsFora = golsFora;

    const eventos = [];
    gerarEventos(golsCasa, jogadoresCasa, jogo.timeCasa.nome, eventos, 0.9);
    gerarEventos(golsFora, jogadoresFora, jogo.timeFora.nome, eventos, 0.9);
    jogo.detalhes = eventos;

    const contagem = {};
    eventos.forEach(ev => {
      if (!contagem[ev.nome]) contagem[ev.nome] = 0;
      contagem[ev.nome] += ev.tipo === "gol" ? 3 : 1;
    });
    const melhor = Object.entries(contagem).sort((a, b) => b[1] - a[1])[0];
    if (melhor) jogo.melhor = melhor[0];
  });

  mostrarRodada();
  atualizarClassificacao();
}







function gerarEventos(qtdGols, jogadores, nomeTime, eventos, probAssist) {
  const distribuicaoGol = {
    "ATA": 40,
    "PTA": 25,
    "MEI": 18,
    "LAT": 11,
    "ZAG": 5,
    "GOL": 1
  };

  const distribuicaoAssist = {
    "MEI": 40,
    "PTA": 25,
    "ATA": 15,
    "LAT": 15,
    "ZAG": 4,
    "GOL": 1
  };

  for (let i = 0; i < qtdGols; i++) {
    const minuto = Math.floor(Math.random() * 90) + 1;

    let atacante = escolherPorPesoDistribuido(jogadores, distribuicaoGol);

    // 🔻 Nerf se for o atacante prejudicado
    if (eventosEspeciais.atacanteNerfado && atacante.nome === eventosEspeciais.atacanteNerfado) {
      if (Math.random() > 0.1) {
        // 90% de chance de trocar por outro jogador
        atacante = escolherAleatorio(jogadores.filter(j => j.nome !== atacante.nome));
      }
    }

    // 🔺 Boost se for meia/ponta especial artilheiro
    let repetirGol = false;
    if (eventosEspeciais.meiasArtilheiros.includes(atacante.nome)) {
      if (Math.random() < 0.5) repetirGol = true;
    }

    eventos.push({ minuto, tipo: "gol", nome: atacante.nome, time: nomeTime });
    if (repetirGol) {
      eventos.push({ minuto: minuto + 1, tipo: "gol", nome: atacante.nome, time: nomeTime });
    }

    // 🎯 Assistência com distribuição realista
    if (Math.random() < probAssist) {
      const assistente = escolherPorPesoDistribuido(jogadores, distribuicaoAssist);
      if (assistente && assistente.nome !== atacante.nome) {
        eventos.push({ minuto, tipo: "assist", nome: assistente.nome, time: nomeTime });
      }
    }
  }
}











function obterJogadoresDoTime(idTime) {
  const div = document.getElementById("tit" + idTime);
  if (!div) return [];

  const nomes = div.querySelectorAll(".nomeJogador");
  const overs = div.querySelectorAll(".overJogador");
  const posicoes = div.querySelectorAll(".posicaoJogador");

  const jogadores = [];
  for (let i = 0; i < nomes.length; i++) {
    let over = parseInt(overs[i].value);
    const nome = nomes[i].value || `Jogador ${i + 1}`;
    const posicao = posicoes[i].value;

    // Aplicar eventos especiais
    const rodada = rodadaAtual;

    if (eventosEspeciais.overReduzidoPermanente.includes(idTime)) over -= 5;

    eventosEspeciais.overReduzidoTemporario.forEach(ev => {
      if (ev.id === idTime && rodada >= ev.inicio && rodada <= ev.fim) over -= 10;
    });

    eventosEspeciais.overAumentadoTemporario.forEach(ev => {
      if (ev.id === idTime && rodada >= ev.inicio && rodada <= ev.fim) over += 10;
    });

    if (eventosEspeciais.overAumentadoPermanente.includes(idTime)) over += 10;

    over = Math.max(1, Math.min(over, 99));

    jogadores.push({
      nome,
      overall: over,
      posicao
    });
  }

  return jogadores;
}


function calcularForca(jogadores, posicoes) {
  const filtrados = jogadores.filter(j => posicoes.includes(j.posicao));
  const soma = filtrados.reduce((acc, j) => acc + j.overall, 0);
  return filtrados.length ? soma : 0; // soma total, não média
}


// usa distribuição de Poisson — mais realista
function gerarNumeroDeGols(media) {
  // Distribuição de Poisson para mais realismo
  let L = Math.exp(-media);
  let k = 0;
  let p = 1;
  do {
    k++;
    p *= Math.random();
  } while (p > L);
  return k - 1;
}



function escolherPorPesoDistribuido(jogadores, distribuicao) {
  const listaPonderada = [];

  for (const posicao in distribuicao) {
    const peso = distribuicao[posicao];
    const jogadoresDaPosicao = jogadores.filter(j => j.posicao === posicao);
    jogadoresDaPosicao.forEach(jogador => {
      for (let i = 0; i < peso; i++) {
        listaPonderada.push(jogador);
      }
    });
  }

  if (listaPonderada.length === 0) return jogadores[Math.floor(Math.random() * jogadores.length)];
  return listaPonderada[Math.floor(Math.random() * listaPonderada.length)];
}



function mostrarDetalhesJogo(jogo) {
  const div = document.createElement("div");
  div.style = `
    position: fixed;
    top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    background: white;
    border-radius: 15px;
    padding: 20px;
    z-index: 999999;
    box-shadow: 0 4px 12px rgba(0,0,0,0.4);
    width: 400px;
    max-height: 90vh;
    overflow-y: auto;
    text-align: center;
  `;

  const logoCasa = jogo.timeCasa.logo;
  const logoFora = jogo.timeFora.logo;

  let html = `
    <div style="display:flex; justify-content:space-around; align-items:center;">
      <div><img src="${logoCasa}" style="height:50px;"><br><strong>${jogo.timeCasa.nome}</strong></div>
      <div style="font-size:24px; font-weight:bold;">${jogo.golsCasa} x ${jogo.golsFora}</div>
      <div><img src="${logoFora}" style="height:50px;"><br><strong>${jogo.timeFora.nome}</strong></div>
    </div>
    <hr>
    <div style="display: flex; justify-content: space-between; text-align: left; gap: 10px;">
      <div style="width: 48%; text-align: left;">
  `;

  const eventosCasa = jogo.detalhes
    .filter(ev => ev.time === jogo.timeCasa.nome)
    .sort((a, b) => a.minuto - b.minuto);
  eventosCasa.forEach(ev => {
    if (ev.tipo === "gol") {
      html += `<p style="font-size: 16px; margin: 2px 0;"><strong>${ev.nome} ${ev.minuto}'</strong></p>`;
    } else {
      html += `<p style="font-size: 13px; margin: 2px 0;">A: ${ev.nome}</p>`;
    }
  });

  html += `</div><div style="width: 48%; text-align: right;">
  `;

  const eventosFora = jogo.detalhes
    .filter(ev => ev.time === jogo.timeFora.nome)
    .sort((a, b) => a.minuto - b.minuto);
  eventosFora.forEach(ev => {
    if (ev.tipo === "gol") {
      html += `<p style="font-size: 16px; margin: 2px 0;"><strong>${ev.nome} ${ev.minuto}'</strong></p>`;
    } else {
      html += `<p style="font-size: 13px; margin: 2px 0;">A: ${ev.nome}</p>`;
    }
  });

  html += `</div></div>`;

  if (jogo.melhor) {
    html += `<hr><p><strong>⭐ Melhor da Partida:</strong> ${jogo.melhor}</p>`;
  }

  html += "</div><br><button onclick='this.parentElement.remove()'>Fechar</button>";

  div.innerHTML = html;
  document.body.appendChild(div);
}


function atualizarClassificacao() {
  const estatisticas = {};

  timesBrasileirao.forEach(t => {
    estatisticas[t.nome] = {
      nome: t.nome,
      logo: t.logo,
      pts: 0, v: 0, e: 0, d: 0,
      gp: 0, gc: 0, sg: 0, jogos: 0
    };
  });

  for (let i = 0; i <= rodadaAtual; i++) {
    rodadas[i].forEach(jogo => {
      const casa = estatisticas[jogo.timeCasa.nome];
      const fora = estatisticas[jogo.timeFora.nome];
      if (jogo.golsCasa === null || jogo.golsFora === null) return;

      casa.jogos++; fora.jogos++;
      casa.gp += jogo.golsCasa;
      casa.gc += jogo.golsFora;
      fora.gp += jogo.golsFora;
      fora.gc += jogo.golsCasa;

      if (jogo.golsCasa > jogo.golsFora) {
        casa.pts += 3;
        casa.v += 1;
        fora.d += 1;
      } else if (jogo.golsCasa < jogo.golsFora) {
        fora.pts += 3;
        fora.v += 1;
        casa.d += 1;
      } else {
        casa.pts += 1;
        fora.pts += 1;
        casa.e += 1;
        fora.e += 1;
      }

      casa.sg = casa.gp - casa.gc;
      fora.sg = fora.gp - fora.gc;
    });
  }

  const ordenados = Object.values(estatisticas).sort((a, b) => {
    if (b.pts !== a.pts) return b.pts - a.pts;
    if (b.v !== a.v) return b.v - a.v;
    if (b.sg !== a.sg) return b.sg - a.sg;
    if (b.gp !== a.gp) return b.gp - a.gp;
    return a.nome.localeCompare(b.nome);
  });

  // Armazenar cópia da classificação atual
  historicoClassificacao[rodadaAtual] = JSON.parse(JSON.stringify(ordenados));

  const corpo = document.getElementById("corpoTabela");
  corpo.innerHTML = "";
  ordenados.forEach((t, i) => {
    const linha = document.createElement("tr");
    linha.innerHTML = `
      <td>${i + 1}</td>
      <td><img src="${t.logo}" style="width:24px;"></td>
      <td>${t.nome}</td>
      <td><b>${t.pts}</b></td>
      <td>${t.jogos}</td>
      <td>${t.v}</td>
      <td>${t.e}</td>
      <td>${t.d}</td>
      <td>${t.gp}</td>
      <td>${t.gc}</td>
      <td>${t.sg}</td>
    `;
    corpo.appendChild(linha);
  });
}

function rodadaAnterior() {
  if (rodadaAtual > 0) {
    rodadaAtual--;
    mostrarRodada();
    exibirClassificacaoDaRodada(rodadaAtual);
  }
}

function rodadaProxima() {
  if (rodadaAtual < rodadas.length - 1) {
    rodadaAtual++;
    mostrarRodada();
    exibirClassificacaoDaRodada(rodadaAtual);
  }
}

function exibirClassificacaoDaRodada(indice) {
  const classificacao = historicoClassificacao[indice];
  if (!classificacao) return;

  const corpo = document.getElementById("corpoTabela");
  corpo.innerHTML = "";
  classificacao.forEach((t, i) => {
    const linha = document.createElement("tr");
    linha.innerHTML = `
      <td>${i + 1}</td>
      <td><img src="${t.logo}" style="width:24px;"></td>
      <td>${t.nome}</td>
      <td><b>${t.pts}</b></td>
      <td>${t.jogos}</td>
      <td>${t.v}</td>
      <td>${t.e}</td>
      <td>${t.d}</td>
      <td>${t.gp}</td>
      <td>${t.gc}</td>
      <td>${t.sg}</td>
    `;
    corpo.appendChild(linha);
  });
}

function simularTodasRodadas() {
  while (rodadaAtual < rodadas.length) {
    simularRodada();
    rodadaAtual++;
  }

  // Atualiza tela final
  if (rodadaAtual >= rodadas.length) {
    rodadaAtual = rodadas.length - 1;
    mostrarRodada();
    exibirClassificacaoDaRodada(rodadaAtual);
  }
}

function mostrarRanking(tipo) {
  const contagem = {};

  for (let i = 0; i <= rodadaAtual; i++) {
    rodadas[i].forEach(jogo => {
      jogo.detalhes.forEach(ev => {
        const condicao =
          (tipo === "gols" && ev.tipo === "gol") ||
          (tipo === "assist" && ev.tipo === "assist");

        if (condicao) {
          const chave = ev.nome + "|" + ev.time;
          if (!contagem[chave]) contagem[chave] = 0;
          contagem[chave]++;
        }
      });
    });
  }

  const ordenado = Object.entries(contagem)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  const titulo = tipo === "gols" ? "Top 10 Artilheiros" : "Top 10 Assistentes";
  document.getElementById("tituloRanking").innerText = titulo;

  const lista = document.getElementById("listaRanking");
  lista.innerHTML = "";

  // Criar tabela
  const tabela = document.createElement("table");
  tabela.className = "tabela-classificacao";
  tabela.innerHTML = `
  
    <tr>
      <th>#</th>
      <th>${tipo === "gols" ? "Gols" : "Assistências"}</th>
      <th>Time</th>
      <th>Nome</th>
    </tr>
  `;

  ordenado.forEach(([chave, qtd], i) => {
    const [nome, timeNome] = chave.split("|");
    const time = timesBrasileirao.find(t => t.nome === timeNome);

    const linha = document.createElement("tr");
    linha.innerHTML = `
      <td>${i + 1}</td>
      <td>${qtd}</td>
      <td><img src="${time?.logo || ''}" alt="${timeNome}" style="height:20px;"></td>
      <td>${nome}</td>
    `;
    tabela.appendChild(linha);
  });

  lista.appendChild(tabela);
  document.getElementById("popRanking").style.display = "flex";
}

function mostrarTimeIdeal(isCampeonato) {
  const estatisticas = {};

  for (let i = 0; i <= (isCampeonato ? rodadas.length - 1 : rodadaAtual); i++) {
    rodadas[i].forEach(jogo => {
      jogo.detalhes.forEach(ev => {
        const chave = ev.nome + "|" + ev.time;
        if (!estatisticas[chave]) estatisticas[chave] = { pontos: 0, time: ev.time };
        if (ev.tipo === "gol") estatisticas[chave].pontos += 3;
        else if (ev.tipo === "assist") estatisticas[chave].pontos += 1;
      });
    });
  }

  const todosJogadores = [];

  for (const time of timesBrasileirao) {
    const jogadores = obterJogadoresDoTime(time.id);
    for (const jogador of jogadores) {
      const chave = jogador.nome + "|" + time.nome;
      if (estatisticas[chave]) {
        todosJogadores.push({
          nome: jogador.nome,
          time: time.nome,
          logo: time.logo,
          posicao: jogador.posicao,
          pontos: estatisticas[chave].pontos
        });
      }
    }
  }

  const formacao = {
    "GOL": 1,
    "LAT": 2,
    "ZAG": 2,
    "MEI": 3,
    "PTA": 2,
    "ATA": 1
  };

  const selecionados = [];

  for (const pos in formacao) {
    const candidatos = todosJogadores
      .filter(j => j.posicao === pos && !selecionados.includes(j.nome))
      .sort((a, b) => b.pontos - a.pontos)
      .slice(0, formacao[pos]);
    selecionados.push(...candidatos);
  }

  // Construção da tabela
  const tabela = document.createElement("table");
  tabela.className = "tabela-classificacao";
  tabela.innerHTML = `
    <tr>
      <th>#</th>
      <th>Posição</th>
      <th>Time</th>
      <th>Nome</th>
    </tr>
  `;

  selecionados.forEach((jogador, i) => {
    const linha = document.createElement("tr");
    linha.innerHTML = `
      <td>${i + 1}</td>
      <td>${jogador.posicao}</td>
      <td><img src="${jogador.logo}" style="height:20px;" alt="${jogador.time}"></td>
      <td>${jogador.nome}</td>
    `;
    tabela.appendChild(linha);
  });

  const div = document.getElementById("conteudoTimeIdeal");
  div.innerHTML = "";
  div.appendChild(tabela);

  document.getElementById("tituloTimeIdeal").innerText = isCampeonato ? "Time do Campeonato" : "Time da Rodada";
  document.getElementById("popTimeIdeal").style.display = "flex";
}

function mostrarForcaTimes() {
  const lista = document.getElementById("listaForcaTimes");
  lista.innerHTML = "";

  const listaTimes = timesBrasileirao.map(time => {
    const jogadores = obterJogadoresDoTime(time.id); // pega todos os jogadores
    const soma = jogadores.reduce((total, j) => total + j.overall, 0);
    const media = (soma / 11).toFixed(2); // divide por 11, SEMPRE

    return {
      nome: time.nome,
      logo: time.logo,
      media
    };
  });

  listaTimes.sort((a, b) => b.media - a.media); // do mais forte ao mais fraco

  listaTimes.forEach(t => {
    const bloco = document.createElement("div");
    bloco.className = "bloco-time";
    bloco.innerHTML = `
      <img src="${t.logo}" alt="${t.nome}">
      <div>${t.nome}</div>
      <div>${t.media} OVR</div>
    `;
    lista.appendChild(bloco);
  });

  document.getElementById("popForcaTimes").style.display = "flex";
}

document.querySelector("#titvito .btnSalvar").addEventListener("click", () => {
  const container = document.getElementById("titvito");
  const overInputs = container.querySelectorAll(".overJogador");

  let soma = 0;
  for (let i = 0; i < 11; i++) {
    const val = parseFloat(overInputs[i]?.value) || 0;
    soma += val;
  }

  const media = (soma / 11).toFixed(2);
  document.getElementById("mediaTitulares-vito").innerText = `Média: ${media}`;
});

function mostrarTimeRodada() {
  const jogadores = [];

  const rodada = rodadas[rodadaAtual];
  rodada.forEach(jogo => {
    const jogadoresCasa = obterJogadoresDoTime(jogo.timeCasa.id);
    const jogadoresFora = obterJogadoresDoTime(jogo.timeFora.id);

    jogadoresCasa.forEach(j => jogadores.push({ ...j, time: jogo.timeCasa.nome }));
    jogadoresFora.forEach(j => jogadores.push({ ...j, time: jogo.timeFora.nome }));
  });

  const porPosicao = {
    GOL: [],
    DEF: [], // LAT ou ZAG
    MEI: [],
    ATA: []  // PTA ou ATA
  };

  jogadores.forEach(j => {
    const obj = { nome: j.nome, overall: j.overall, posicao: j.posicao, time: j.time };
    if (j.posicao === "GOL") porPosicao.GOL.push(obj);
    else if (j.posicao === "LAT" || j.posicao === "ZAG") porPosicao.DEF.push(obj);
    else if (j.posicao === "MEI") porPosicao.MEI.push(obj);
    else if (j.posicao === "PTA" || j.posicao === "ATA") porPosicao.ATA.push(obj);
  });

  function topN(arr, n) {
    return arr.sort((a, b) => b.overall - a.overall).slice(0, n);
  }

  const timeRodada = [
    ...topN(porPosicao.GOL, 1),
    ...topN(porPosicao.DEF, 4),
    ...topN(porPosicao.MEI, 3),
    ...topN(porPosicao.ATA, 3)
  ];

  const conteudo = document.getElementById("conteudoTimeRodada");
  conteudo.innerHTML = "";

  timeRodada.forEach(j => {
    const div = document.createElement("div");
    div.innerHTML = `<b>${j.nome}</b> (${j.posicao}) - ${j.time} | Overall: ${j.overall}`;
    div.style.marginBottom = "6px";
    conteudo.appendChild(div);
  });

  document.getElementById("popupTimeRodada").style.display = "flex";
}


document.getElementById("btnAmistoso").addEventListener("click", mostrarTabelaForca);

function mostrarTabelaForca() {
  const corpo = document.getElementById("corpoForcaTimes");
  corpo.innerHTML = "";

  const dados = timesBrasileirao.map(time => {
    const jogadores = obterJogadoresDoTime(time.id);
    const defesa = calcularMedia(jogadores, ["GOL", "LAT", "ZAG"]);
    const meio = calcularMedia(jogadores, ["MEI"]);
    const ataque = calcularMedia(jogadores, ["ATA", "PTA"]);
    const total = calcularMedia(jogadores, ["GOL", "LAT", "ZAG", "MEI", "ATA", "PTA"]);

    return {
      ...time,
      defesa,
      meio,
      ataque,
      total
    };
  });

  dados.sort((a, b) => b.total - a.total);

  dados.forEach((time, index) => {
    const linha = document.createElement("tr");
    linha.innerHTML = `
      <td>${index + 1}</td>
      <td><img src="${time.logo}" alt="${time.nome}" style="width:25px;"></td>
      <td>${time.defesa.toFixed(1)}</td>
      <td>${time.meio.toFixed(1)}</td>
      <td>${time.ataque.toFixed(1)}</td>
      <td><b>${time.total.toFixed(1)}</b></td>
    `;
    corpo.appendChild(linha);
  });

  document.getElementById("tabelaForcas").style.display = "flex";
}

function calcularMedia(jogadores, posicoes) {
  const filtrados = jogadores.filter(j => posicoes.includes(j.posicao));
  if (filtrados.length === 0) return 0;
  const soma = filtrados.reduce((acc, j) => acc + j.overall, 0);
  return soma / filtrados.length;
}

function mostrarInfo() {
  const popup = document.getElementById('infoPopup');
  popup.style.display = 'block';
}

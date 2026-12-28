// Simuladores das aulas. Cada página escolhe o seu com data-simulador="nome".
// Este arquivo é igual nos quatro sites. Os dados são inventados para estudo, e nada é enviado.
(function () {
  function el(tag, classe, texto) {
    const e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto != null) e.textContent = texto;
    if (tag === "button") e.type = "button";
    return e;
  }

  // Lista de desafios. Um desafio cumprido continua marcado, mesmo se o aluno mudar tudo depois.
  function desafios(textos, conclusao) {
    const caixa = el("div", "sim-desafios");
    const lista = el("ul");
    const fim = el("p", "sim-fim", conclusao);
    fim.hidden = true;
    const itens = textos.map(function (t) {
      const li = el("li");
      const marca = el("span", "sim-marca", "○");
      marca.setAttribute("role", "img");
      marca.setAttribute("aria-label", "a fazer");
      li.append(marca, el("span", "", t));
      lista.append(li);
      return { li: li, marca: marca, feito: false };
    });
    const aviso = el("div");
    aviso.setAttribute("role", "status");
    aviso.append(fim);
    caixa.append(el("h3", "", "Desafios"), lista, aviso);
    return {
      caixa: caixa,
      cumprir: function (n) {
        const i = itens[n];
        if (i.feito) return;
        i.feito = true;
        i.li.classList.add("feito");
        i.marca.textContent = "✓";
        i.marca.setAttribute("aria-label", "cumprido");
        fim.hidden = !itens.every(function (x) { return x.feito; });
      }
    };
  }

  // Grupo de opções em botões: escolha única, ou várias com "varias".
  function opcoes(titulo, lista, inicial, mudou, varias) {
    const f = el("fieldset", "sim-opcoes");
    f.append(el("legend", "", titulo));
    const nome = "sim-" + Math.random().toString(36).slice(2);
    lista.forEach(function (o) {
      const l = el("label");
      const i = el("input");
      i.type = varias ? "checkbox" : "radio";
      i.name = nome;
      i.checked = varias ? inicial.includes(o.valor) : inicial === o.valor;
      i.addEventListener("change", function () { mudou(o.valor, i.checked); });
      l.append(i, el("span", "", o.texto));
      f.append(l);
    });
    return f;
  }

  function dados(rotulos) {
    const dl = el("dl", "sim-dados");
    const campos = rotulos.map(function (r) {
      const g = el("div");
      const dd = el("dd");
      g.append(el("dt", "", r), dd);
      dl.append(g);
      return dd;
    });
    return { dl: dl, mostrar: function (v) { v.forEach(function (x, i) { campos[i].textContent = x; }); } };
  }

  // Resultado que acompanha a rolagem no celular, para o aluno ver o efeito enquanto muda as opções.
  function fixo() {
    const d = el("div", "sim-fixo");
    d.append.apply(d, arguments);
    return d;
  }

  const simuladores = {
    firewall: function (raiz) {
      const redes = { convidados: "Convidados", usuarios: "Usuários", internet: "Internet", servidor: "Servidor interno", dns: "DNS do firewall", qualquer: "Qualquer" };
      const acessos = [
        ["O celular do visitante consulta o DNS", "convidados", "dns", true],
        ["O celular do visitante abre um site", "convidados", "internet", true],
        ["O celular do visitante tenta abrir o servidor de arquivos", "convidados", "servidor", false],
        ["O notebook da secretária consulta o DNS", "usuarios", "dns", true],
        ["O notebook da secretária abre um site", "usuarios", "internet", true],
        ["O notebook da secretária salva um arquivo no servidor", "usuarios", "servidor", true],
        ["Alguém da internet tenta entrar no servidor", "internet", "servidor", false]
      ];
      // A empresa começa com uma regra larga demais.
      let regras = [{ acao: "permitir", de: "convidados", para: "qualquer" }];
      const metas = desafios([
        "Deixe os sete acessos com o resultado que a empresa precisa.",
        "Consiga o mesmo resultado sem usar “Qualquer” em nenhuma regra que permite."
      ], "Muito bem. A primeira regra que combina decide, e o que ninguém liberou fica bloqueado. Liberar só o necessário evita surpresas quando surge uma rede nova.");

      function menu(rotulo, valores) {
        const l = el("label", "sim-campo");
        const s = el("select");
        valores.forEach(function (v) {
          const o = el("option", "", v === "permitir" ? "Permitir" : v === "bloquear" ? "Bloquear" : redes[v]);
          o.value = v;
          s.append(o);
        });
        l.append(el("span", "", rotulo), s);
        return { l: l, s: s };
      }
      const acao = menu("Ação", ["permitir", "bloquear"]);
      const de = menu("Origem", ["convidados", "usuarios", "internet", "qualquer"]);
      const para = menu("Destino", ["internet", "servidor", "dns", "qualquer"]);
      const incluir = el("button", "botao", "Adicionar regra");
      const nova = el("div", "sim-nova");
      nova.append(acao.l, de.l, para.l, incluir);
      const lista = el("ol", "sim-regras");
      const testes = el("ul", "sim-acessos");
      const resumo = el("p", "sim-resumo");
      resumo.setAttribute("role", "status");

      function botao(texto, rotulo, ativo, agir) {
        const b = el("button", "sim-mini", texto);
        b.setAttribute("aria-label", rotulo);
        b.disabled = !ativo;
        b.addEventListener("click", agir);
        return b;
      }
      function trocar(i, j) {
        const r = regras[i];
        regras[i] = regras[j];
        regras[j] = r;
        desenhar();
        // Mantém o foco na regra que se moveu.
        const li = lista.children[j];
        const b = li.querySelectorAll("button")[j < i ? 0 : 1];
        (b.disabled ? li.querySelector("button:not(:disabled)") : b).focus();
      }
      function combina(r, a) {
        return (r.de === "qualquer" || r.de === a[1]) && (r.para === "qualquer" || r.para === a[2]);
      }
      function desenhar() {
        lista.replaceChildren();
        regras.forEach(function (r, i) {
          const li = el("li", r.acao);
          const nome = "regra " + (i + 1);
          li.append(
            el("span", "sim-texto", (i + 1) + ". " + (r.acao === "permitir" ? "Permitir" : "Bloquear") + ": " + redes[r.de] + " → " + redes[r.para]),
            botao("↑", "Subir a " + nome, i > 0, function () { trocar(i, i - 1); }),
            botao("↓", "Descer a " + nome, i < regras.length - 1, function () { trocar(i, i + 1); }),
            botao("✕", "Apagar a " + nome, true, function () { regras.splice(i, 1); desenhar(); incluir.focus(); })
          );
          lista.append(li);
        });
        const li = el("li", "bloquear padrao");
        li.append(el("span", "sim-texto", "Fim da lista. Bloquear todo o resto"));
        lista.append(li);

        let certos = 0;
        testes.replaceChildren();
        acessos.forEach(function (a) {
          const n = regras.findIndex(function (r) { return combina(r, a); });
          const passou = n >= 0 && regras[n].acao === "permitir";
          const certo = passou === a[3];
          if (certo) certos++;
          const item = el("li", certo ? "sim-certo" : "sim-errado");
          item.append(
            el("strong", "", (certo ? "✓ " : "✗ ") + a[0]),
            el("span", "", (passou ? "Passou" : "Bloqueado") + " pela " + (n >= 0 ? "regra " + (n + 1) : "regra final") + ". " + (certo ? "É o que a empresa precisa." : "Deveria " + (a[3] ? "passar." : "ser bloqueado.")))
          );
          testes.append(item);
        });
        resumo.textContent = certos + " de " + acessos.length + " acessos como a empresa precisa.";
        if (certos === acessos.length) {
          metas.cumprir(0);
          if (!regras.some(function (r) { return r.acao === "permitir" && (r.de === "qualquer" || r.para === "qualquer"); })) metas.cumprir(1);
        }
      }
      incluir.addEventListener("click", function () {
        regras.push({ acao: acao.s.value, de: de.s.value, para: para.s.value });
        desenhar();
      });
      const recomecar = el("button", "botao claro", "Recomeçar");
      recomecar.addEventListener("click", function () {
        regras = [{ acao: "permitir", de: "convidados", para: "qualquer" }];
        desenhar();
      });
      nova.append(recomecar);
      raiz.append(
        el("p", "", "Você cuida do firewall de uma empresa pequena. Os visitantes só podem usar a internet, e a equipe usa a internet e o servidor. Monte as regras e veja na hora o que acontece com cada acesso."),
        metas.caixa, fixo(resumo),
        el("h3", "", "Regras, lidas de cima para baixo"), nova, lista,
        el("h3", "", "Teste dos acessos"), testes,
        el("p", "sim-nota", "As respostas de uma conexão permitida voltam sozinhas, porque o firewall guarda o estado dela.")
      );
      desenhar();
    },

    busca: function (raiz) {
      // Títulos inventados. "util" indica os que respondem à pergunta de pesquisa.
      const base = [
        ["Intrusion detection with machine learning in network traffic", true],
        ["Deep learning for intrusion detection using network flow records", true],
        ["Anomaly detection in network traffic with machine learning", true],
        ["Lightweight machine learning for anomaly detection in campus network flow", true],
        ["Deep learning and anomaly detection in encrypted network traffic", true],
        ["Comparing machine learning models for intrusion detection on network flow data", true],
        ["Intrusion detection in school network traffic: machine learning tested with a user survey", true],
        ["Deep learning intrusion detection for small company network traffic", true],
        ["A survey of machine learning for intrusion detection in network traffic", false],
        ["Anomaly detection in network traffic with deep learning: a survey", false],
        ["Anomaly detection in medical images with deep learning", false],
        ["Machine learning for anomaly detection in bank transactions", false],
        ["Deep learning for anomaly detection in factory sensors", false],
        ["Intrusion detection with fixed rules in network traffic", false],
        ["Physical intrusion detection with door sensors", false],
        ["Machine learning to predict school dropout", false],
        ["Deep learning for speech recognition in Portuguese", false],
        ["Machine learning to compress network traffic", false],
        ["Network flow optimization in road planning", false],
        ["Measuring network traffic in rural schools", false],
        ["A survey of password habits among students", false],
        ["Firewall configuration errors in small companies", false]
      ];
      const uteis = base.filter(function (b) { return b[1]; }).length;
      const temas = [
        ["O que detectar", ["intrusion detection", "anomaly detection"]],
        ["Com qual técnica", ["machine learning", "deep learning"]],
        ["Em que dados", ["network traffic", "network flow"]]
      ];
      const marcados = new Set(["machine learning"]);
      let operador = "AND";
      const metas = desafios([
        "Encontre os " + uteis + " artigos úteis.",
        "Encontre os " + uteis + " com no máximo 2 resultados fora do tema.",
        "Troque AND por OR com os três temas marcados e veja o que acontece.",
        "Use NOT para retirar as revisões (survey) e descubra o que se perde."
      ], "Muito bem. O OR junta sinônimos, o AND cruza os temas e o NOT corta. Neste caso, o NOT levou junto um artigo útil que só citava a palavra survey. Por isso você registra a expressão e confere o que ficou de fora.");
      const expressao = el("code", "sim-expressao");
      const nums = dados(["Resultados", "Artigos úteis", "Fora do tema"]);
      const lista = el("ul", "sim-acessos");

      function atualizar() {
        const grupos = temas.map(function (t) { return t[1].filter(function (x) { return marcados.has(x); }); }).filter(function (g) { return g.length; });
        const nao = marcados.has("survey");
        const achados = !grupos.length ? [] : base.filter(function (b) {
          const t = b[0].toLowerCase();
          const tem = function (g) { return g.some(function (x) { return t.includes(x); }); };
          return (operador === "AND" ? grupos.every(tem) : grupos.some(tem)) && !(nao && t.includes("survey"));
        });
        const bons = achados.filter(function (b) { return b[1]; }).length;
        const ruido = achados.length - bons;
        let texto = grupos.map(function (g) { return "(" + g.map(function (x) { return "\"" + x + "\""; }).join(" OR ") + ")"; }).join(" " + operador + " ");
        if (nao && texto) texto = (operador === "OR" && grupos.length > 1 ? "(" + texto + ")" : texto) + " NOT \"survey\"";
        expressao.textContent = texto || "Marque pelo menos um termo.";
        nums.mostrar([achados.length, bons + " de " + uteis, ruido]);
        lista.replaceChildren();
        achados.forEach(function (b) {
          const li = el("li", b[1] ? "sim-certo" : "sim-fora");
          li.append(el("strong", "", b[0]), el("span", "", b[1] ? "Útil" : "Fora do tema"));
          li.firstChild.lang = "en";
          lista.append(li);
        });
        if (bons === uteis) metas.cumprir(0);
        if (bons === uteis && ruido <= 2) metas.cumprir(1);
        if (operador === "OR" && grupos.length === 3) metas.cumprir(2);
        if (nao && operador === "AND" && grupos.length === 3 && bons === uteis - 1) metas.cumprir(3);
      }
      function marcar(v, sim) {
        if (sim) marcados.add(v);
        else marcados.delete(v);
        atualizar();
      }
      const painel = el("div", "sim-painel");
      temas.forEach(function (t) {
        painel.append(opcoes(t[0], t[1].map(function (x) { return { valor: x, texto: x }; }), Array.from(marcados), marcar, true));
      });
      painel.append(
        opcoes("Entre os temas", [{ valor: "AND", texto: "AND" }, { valor: "OR", texto: "OR" }], operador, function (v) { operador = v; atualizar(); }),
        opcoes("Retirar com NOT", [{ valor: "survey", texto: "survey" }], [], marcar, true)
      );
      raiz.append(
        el("p", "", "Pergunta de pesquisa: o aprendizado de máquina ajuda a detectar invasões pelo tráfego da rede? Marque os termos e veja o que a busca encontra em uma base fictícia de " + base.length + " artigos."),
        metas.caixa, fixo(nums.dl), painel, expressao, lista
      );
      atualizar();
    },

    campanha: function (raiz) {
      // Modelo simplificado. "teto" é a verba a partir da qual o público começa a se repetir e o CPM sobe.
      const publicos = {
        amplo: { texto: "Todo mundo", cpm: 8, ctr: 1, conversao: 5, ltv: 3, teto: 5000 },
        genero: { texto: "Quem joga o gênero", cpm: 15, ctr: 2, conversao: 15, ltv: 6, teto: 2000 },
        parecidos: { texto: "Fãs de um jogo parecido", cpm: 30, ctr: 2.6, conversao: 20, ltv: 8, teto: 800 }
      };
      const anuncios = {
        exagera: { texto: "Promete mais do que o jogo tem", ctr: 1.5, conversao: 0.5, ltv: 0.7 },
        mostra: { texto: "Mostra o jogo de verdade", ctr: 1, conversao: 1, ltv: 1 }
      };
      const paginas = {
        fraca: { texto: "Texto genérico e poucas imagens", conversao: 0.6 },
        clara: { texto: "Clara, com vídeo e gênero no topo", conversao: 1 }
      };
      const escolha = { publico: "amplo", anuncio: "exagera", pagina: "fraca", verba: 1000 };
      const lucrou = new Set();
      const metas = desafios([
        "Faça a campanha dar lucro (ROI acima de zero).",
        "Traga pelo menos 300 jogadores novos, ainda com lucro.",
        "Pegue uma campanha com lucro e aumente só a verba até ela dar prejuízo."
      ], "Muito bem. O anúncio traz o clique, mas é a página que confirma a promessa. E mais verba nem sempre traz mais lucro: quando o público se repete, cada jogador novo custa mais.");
      const reais = function (v) { return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }); };
      const inteiro = function (v) { return Math.round(v).toLocaleString("pt-BR"); };
      const nums = dados(["Impressões", "Cliques", "Jogadores novos", "CTR", "CPC", "Conversão", "CAC", "LTV", "ROI"]);
      const barras = el("div", "sim-barras");
      const linhas = ["Investimento", "Retorno"].map(function (n) {
        const d = el("div");
        const b = el("div", "sim-barra");
        const v = el("strong");
        d.append(el("span", "", n), b, v);
        barras.append(d);
        return { b: b, v: v };
      });
      const leitura = el("p", "sim-resumo");
      leitura.setAttribute("role", "status");
      const verba = el("input");
      verba.type = "range";
      verba.min = 200;
      verba.max = 5000;
      verba.step = 100;
      verba.value = escolha.verba;
      const rotulo = el("label", "sim-verba");
      const valor = el("strong");
      rotulo.append(el("span", "", "Verba da campanha: "), valor, verba);

      function atualizar() {
        const p = publicos[escolha.publico];
        const a = anuncios[escolha.anuncio];
        const g = paginas[escolha.pagina];
        const cpm = p.cpm * (1 + Math.max(0, escolha.verba - p.teto) / 2500);
        const impressoes = escolha.verba / cpm * 1000;
        const ctr = p.ctr * a.ctr;
        const cliques = impressoes * ctr / 100;
        const conversao = p.conversao * a.conversao * g.conversao;
        const novos = cliques * conversao / 100;
        const cac = escolha.verba / novos;
        const ltv = p.ltv * a.ltv;
        const retorno = novos * ltv;
        const roi = (retorno - escolha.verba) / escolha.verba * 100;
        const porcento = function (v) { return v.toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + "%"; };
        valor.textContent = reais(escolha.verba);
        nums.mostrar([inteiro(impressoes), inteiro(cliques), inteiro(novos), porcento(ctr), reais(escolha.verba / cliques), porcento(conversao), reais(cac), reais(ltv), porcento(Math.round(roi))]);
        const maior = Math.max(escolha.verba, retorno);
        [escolha.verba, retorno].forEach(function (v, i) {
          linhas[i].b.style.width = v / maior * 100 + "%";
          linhas[i].v.textContent = reais(v);
        });
        const lucro = Math.round(roi) > 0;
        barras.classList.toggle("lucro", lucro);
        leitura.textContent = lucro
          ? "Lucro: cada jogador custa " + reais(cac) + " e gera " + reais(ltv) + "."
          : Math.round(roi) === 0
            ? "Empate: cada jogador custa praticamente o que gera."
            : "Prejuízo: cada jogador custa " + reais(cac) + " e gera só " + reais(ltv) + ".";
        const combinacao = escolha.publico + escolha.anuncio + escolha.pagina;
        if (lucro) {
          lucrou.add(combinacao);
          metas.cumprir(0);
          if (Math.round(novos) >= 300) metas.cumprir(1);
        } else if (Math.round(roi) < 0 && lucrou.has(combinacao)) metas.cumprir(2);
      }
      function grupo(titulo, tabela, campo) {
        return opcoes(titulo, Object.keys(tabela).map(function (k) { return { valor: k, texto: tabela[k].texto }; }), escolha[campo], function (v) {
          escolha[campo] = v;
          atualizar();
        });
      }
      verba.addEventListener("input", function () {
        escolha.verba = Number(verba.value);
        atualizar();
      });
      const painel = el("div", "sim-painel");
      painel.append(grupo("Público", publicos, "publico"), grupo("Anúncio", anuncios, "anuncio"), grupo("Página da loja", paginas, "pagina"));
      raiz.append(
        el("p", "", "A campanha do seu jogo está dando prejuízo. Mude as decisões e a verba e acompanhe os indicadores."),
        metas.caixa, fixo(barras, leitura), painel, rotulo, nums.dl,
        el("p", "sim-nota", "Os números são inventados, e o modelo é simplificado. O LTV aqui é o que cada jogador deixa em média, e a campanha é o único gasto.")
      );
      atualizar();
    },

    latencia: function (raiz) {
      const L = 640;
      const A = 200;
      const CHAO = 160;
      const TOTAL = 10;
      const VELOCIDADE = 330;
      const PULO = 0.52;
      const corredor = { x: 90, l: 26, a: 34 };
      const obstaculo = { l: 22, a: 34 };
      let atraso = 0;
      let oscila = false;
      let jogo = null;
      const metas = desafios([
        "Jogue uma partida sem atraso.",
        "Jogue com 250 ms e compare o resultado.",
        "Ligue a oscilação e tente se adaptar."
      ], "Muito bem. Com atraso fixo, dá para treinar e apertar antes. Com oscilação, cada comando chega em um tempo diferente, e o treino ajuda menos. Pense em quais gêneros aguentam isso na nuvem.");
      const tela = el("canvas", "sim-tela");
      tela.width = L * 2;
      tela.height = A * 2;
      tela.setAttribute("role", "img");
      tela.setAttribute("aria-label", "Jogo: um corredor precisa pular os obstáculos que vêm da direita.");
      const c = tela.getContext("2d");
      c.scale(2, 2);
      const estilo = getComputedStyle(raiz);
      const cor = function (n) { return estilo.getPropertyValue(n).trim(); };
      const pular = el("button", "botao sim-pular", "Começar");
      const placar = el("p", "sim-resumo", "Pule os " + TOTAL + " obstáculos. Use o botão, a tela do jogo ou a barra de espaço.");
      placar.setAttribute("role", "status");
      const tabela = el("table", "sim-tabela");
      const corpo = el("tbody");
      const cab = el("tr");
      ["Partida", "Atraso", "Oscilação", "Pulou"].forEach(function (t) {
        const th = el("th", "", t);
        th.scope = "col";
        cab.append(th);
      });
      const thead = el("thead");
      thead.append(cab);
      tabela.append(thead, corpo);
      tabela.hidden = true;

      function altura(t) {
        if (!jogo || jogo.salto == null) return 0;
        const k = (t - jogo.salto) / PULO;
        return k >= 0 && k < 1 ? 320 * k * (1 - k) : 0;
      }
      function desenhar(t) {
        c.fillStyle = cor("--realce");
        c.fillRect(0, 0, L, A);
        c.fillStyle = cor("--painel");
        c.fillRect(0, CHAO, L, A - CHAO);
        if (jogo) {
          jogo.obstaculos.forEach(function (o) {
            const x = corredor.x + (o.t - t) * VELOCIDADE;
            if (x < -30 || x > L) return;
            c.fillStyle = o.bateu ? "#b3261e" : cor("--texto");
            c.fillRect(x, CHAO - obstaculo.a, obstaculo.l, obstaculo.a);
          });
        }
        c.fillStyle = cor("--destaque");
        c.beginPath();
        c.roundRect(corredor.x, CHAO - corredor.a - altura(t), corredor.l, corredor.a, 6);
        c.fill();
        // O aviso mostra quando o comando saiu, para o aluno ver o atraso.
        if (jogo && jogo.aperto != null && t - jogo.aperto < 0.18) {
          c.font = "700 16px sans-serif";
          c.fillText("Você apertou", corredor.x - 30, 34);
        }
      }
      function acabar() {
        const pulou = jogo.obstaculos.filter(function (o) { return !o.bateu; }).length;
        const tr = el("tr");
        [corpo.children.length + 1, atraso + " ms", oscila ? "Sim" : "Não", pulou + " de " + TOTAL].forEach(function (v) { tr.append(el("td", "", v)); });
        corpo.append(tr);
        tabela.hidden = false;
        placar.textContent = "Fim da partida: você pulou " + pulou + " de " + TOTAL + ".";
        if (oscila) metas.cumprir(2);
        else if (atraso === 0) metas.cumprir(0);
        else if (atraso === 250) metas.cumprir(1);
        jogo = null;
        controles.disabled = false;
        // A pausa evita que um último toque comece outra partida.
        pular.disabled = true;
        setTimeout(function () {
          pular.disabled = false;
          pular.textContent = "Jogar de novo";
        }, 900);
        desenhar(0);
      }
      function quadro(agora) {
        if (!jogo) return;
        // Se a página parar (troca de aba, por exemplo), o jogo espera em vez de saltar.
        if (jogo.antes != null) jogo.t += Math.min(agora - jogo.antes, 50) / 1000;
        jogo.antes = agora;
        const t = jogo.t;
        // Um comando só tem efeito depois do atraso.
        while (jogo.comandos.length && jogo.comandos[0] <= t) {
          const quando = jogo.comandos.shift();
          if (jogo.salto == null || quando - jogo.salto >= PULO) jogo.salto = quando;
        }
        let passaram = 0;
        jogo.obstaculos.forEach(function (o) {
          const x = corredor.x + (o.t - t) * VELOCIDADE;
          if (x < corredor.x + corredor.l && x + obstaculo.l > corredor.x && altura(t) < obstaculo.a) o.bateu = true;
          if (x + obstaculo.l < corredor.x) passaram++;
        });
        desenhar(t);
        if (passaram === TOTAL) return acabar();
        requestAnimationFrame(quadro);
      }
      function comando() {
        if (pular.disabled) return;
        if (!jogo) {
          const obstaculos = [];
          let t = 2;
          for (let i = 0; i < TOTAL; i++) {
            obstaculos.push({ t: t, bateu: false });
            t += 1.1 + Math.random() * 0.7;
          }
          jogo = { obstaculos: obstaculos, comandos: [], salto: null, aperto: null, antes: null, t: 0 };
          controles.disabled = true;
          pular.textContent = "Pular";
          pular.focus({ preventScroll: true });
          placar.textContent = "Partida em andamento.";
          requestAnimationFrame(quadro);
          return;
        }
        jogo.aperto = jogo.t;
        jogo.comandos.push(jogo.t + atraso / 1000 + (oscila ? Math.random() * 0.25 : 0));
        jogo.comandos.sort(function (a, b) { return a - b; });
      }
      // O jogo responde ao apertar, e não ao soltar. O clique cobre leitores de tela.
      let apertou = false;
      [pular, tela].forEach(function (alvo) {
        alvo.addEventListener("pointerdown", function (ev) {
          if (ev.button || (alvo === tela && !jogo)) return;
          if (alvo === pular) apertou = true;
          comando();
        });
      });
      pular.addEventListener("keydown", function (ev) {
        if (ev.key !== " " && ev.key !== "Enter") return;
        ev.preventDefault();
        if (!ev.repeat) comando();
      });
      pular.addEventListener("keyup", function (ev) { if (ev.key === " ") ev.preventDefault(); });
      pular.addEventListener("click", function () {
        if (!apertou) comando();
        apertou = false;
      });

      const controles = el("fieldset", "sim-painel sim-livre");
      controles.append(
        opcoes("Atraso do comando", [0, 60, 120, 250].map(function (v) { return { valor: v, texto: v ? v + " ms" : "Sem atraso" }; }), 0, function (v) { atraso = v; }),
        opcoes("Oscilação (jitter)", [{ valor: "sim", texto: "Somar de 0 a 250 ms, ao acaso" }], [], function (v, sim) { oscila = sim; }, true)
      );
      raiz.append(
        el("p", "", "No jogo em nuvem, o comando viaja até o servidor e a imagem volta. Escolha o atraso, jogue e compare as partidas."),
        metas.caixa, controles, tela, pular, placar, tabela,
        el("p", "sim-nota", "O atraso simulado se soma ao da sua tela e do seu teclado. Por isso, nem “sem atraso” é zero.")
      );
      desenhar(0);
    }
  };

  document.querySelectorAll("[data-simulador]").forEach(function (raiz) {
    const montar = simuladores[raiz.dataset.simulador];
    if (!montar) return;
    raiz.replaceChildren();
    montar(raiz);
  });
  // O simulador entra depois da página: refaz o salto para a seção do endereço.
  if (location.hash === "#simule" || location.hash === "#pratique") document.querySelector(location.hash).scrollIntoView();
})();

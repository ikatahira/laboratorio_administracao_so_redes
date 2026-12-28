// Vídeo e prática das aulas: arrastar, completar, calcular e escolher.
// O conteúdo fica em praticas.js. Para mudar uma atividade, altere só aquele arquivo.
(function () {
  const raiz = document.querySelector("[data-pratica]");
  if (!raiz || typeof PRATICAS === "undefined") return;
  const aula = raiz.dataset.pratica;
  const dados = PRATICAS[aula];
  if (!dados) return;
  const chave = "pratica-" + location.pathname.replace(/[^/]*$/, "") + aula;

  // No celular, o dedo também rola a página: muda o jeito de arrastar e a instrução.
  const toque = matchMedia("(pointer: coarse)").matches;

  function el(tag, classe, texto) {
    const e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto != null) e.textContent = texto;
    if (tag === "button") e.type = "button";
    return e;
  }

  // Embaralha sem devolver a ordem original.
  function embaralhar(lista) {
    if (new Set(lista).size < 2) return lista.slice();
    let r;
    do {
      r = lista.slice();
      for (let i = r.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [r[i], r[j]] = [r[j], r[i]];
      }
    } while (r.every(function (x, i) { return x === lista[i]; }));
    return r;
  }

  // O progresso fica só neste navegador. Nada é enviado.
  let feitas = [];
  try { feitas = JSON.parse(localStorage.getItem(chave)) || []; } catch (e) { /* sem armazenamento */ }
  const placar = el("div", "placar");
  const placarTexto = el("p");
  const barra = el("progress");
  barra.max = dados.atividades.length;
  barra.setAttribute("aria-hidden", "true");
  placar.append(placarTexto, barra);
  const fim = el("div", "fim");
  fim.hidden = true;
  fim.setAttribute("role", "status");
  function atualizarPlacar() {
    const total = dados.atividades.length;
    const n = dados.atividades.filter(function (a) { return feitas.includes(a.id); }).length;
    placarTexto.textContent = n + " de " + total + " atividades concluídas neste aparelho. Não vale nota.";
    barra.value = n;
    fim.hidden = n < total;
    if (fim.hidden || fim.firstChild) return;
    fim.append(el("p", "", "Você concluiu as atividades desta aula."));
    const seguinte = document.querySelector(".navega .prox");
    if (seguinte) {
      const a = el("a", "botao", seguinte.textContent);
      a.href = seguinte.href;
      fim.append(a);
    }
  }
  function concluir(id, selo) {
    if (!feitas.includes(id)) feitas.push(id);
    try { localStorage.setItem(chave, JSON.stringify(feitas)); } catch (e) { /* sem armazenamento */ }
    selo.hidden = false;
    atualizarPlacar();
  }

  function video(v) {
    const fig = el("figure", "video");
    if (v.arquivo) {
      const t = el("video");
      t.controls = true;
      t.preload = "none";
      t.playsInline = true;
      if (v.capa) t.poster = v.capa;
      t.src = v.arquivo;
      t.setAttribute("aria-label", v.titulo);
      fig.append(t);
    } else {
      // O player do YouTube só carrega depois do clique.
      const b = el("button", "tocar");
      b.append(el("span", "seta", "▶"), el("span", "", "Assistir: " + v.titulo));
      b.addEventListener("click", function () {
        const q = el("iframe");
        q.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(v.youtube) + "?autoplay=1&rel=0";
        q.title = v.titulo;
        q.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
        q.referrerPolicy = "strict-origin-when-cross-origin";
        b.replaceWith(q);
        q.focus();
      });
      fig.append(b);
    }
    const leg = el("figcaption");
    leg.append(el("strong", "", v.titulo), " · " + v.duracao + (v.credito ? " · " + v.credito : ""));
    if (v.youtube) {
      const a = el("a", "", "Abrir no YouTube");
      a.href = "https://www.youtube.com/watch?v=" + encodeURIComponent(v.youtube);
      a.target = "_blank";
      a.rel = "noopener";
      leg.append(" · ", a);
    }
    if (v.observe) leg.append(el("span", "observe", "Ao assistir: " + v.observe));
    fig.append(leg);
    return fig;
  }

  // Rodapé comum: verificar, recomeçar, ver resposta e retorno.
  function rodape(a, selo, acoes) {
    const pe = el("div", "acoes");
    const ver = el("button", "botao", "Verificar");
    const zerar = el("button", "botao claro", "Recomeçar");
    const mostrar = el("button", "botao claro", "Ver resposta");
    mostrar.hidden = true;
    const corrigir = el("button", "botao claro", "Tentar só as erradas");
    corrigir.hidden = true;
    const retorno = el("div", "retorno");
    retorno.setAttribute("role", "status");
    let tentativas = 0;
    function dizer(texto, tipo) {
      retorno.className = "retorno " + (tipo || "");
      retorno.replaceChildren();
      if (!texto) return;
      retorno.append(el("strong", "", texto));
      if (tipo === "bom" && a.explicacao) retorno.append(el("p", "", a.explicacao));
    }
    ver.addEventListener("click", function () {
      const r = acoes.verificar();
      if (r.certas === r.total) {
        dizer("Tudo certo!", "bom");
        mostrar.hidden = corrigir.hidden = true;
        concluir(a.id, selo);
        return;
      }
      if (r.respondidas) tentativas++;
      if (tentativas >= 2) mostrar.hidden = false;
      corrigir.hidden = r.respondidas === r.certas;
      const faltam = Math.max(0, r.total - r.respondidas);
      dizer(r.certas + " de " + r.total + " certas. " +
        (r.respondidas > r.certas ? "Revise as marcadas com ✗. " : "") +
        (faltam ? "Falta responder " + faltam + "." : ""), "rever");
    });
    corrigir.addEventListener("click", function () {
      acoes.tirarErradas();
      dizer("As certas ficaram no lugar. Responda de novo só as que faltam.", "");
      corrigir.hidden = true;
      ver.focus({ preventScroll: true });
    });
    zerar.addEventListener("click", function () {
      tentativas = 0;
      mostrar.hidden = corrigir.hidden = true;
      acoes.zerar();
      dizer("");
    });
    mostrar.addEventListener("click", function () {
      acoes.resolver();
      dizer("Esta é a resposta. Recomece para praticar de novo.", "");
      if (a.explicacao) retorno.append(el("p", "", a.explicacao));
      mostrar.hidden = corrigir.hidden = true;
    });
    pe.append(ver, corrigir, zerar, mostrar);
    return {
      pe: pe,
      retorno: retorno,
      limpar: function () {
        dizer("");
        corrigir.hidden = true;
      }
    };
  }

  // Marca um item como certo ou errado, também em texto para leitores de tela.
  function marcar(e, certo) {
    e.classList.remove("certo", "errado");
    const antigo = e.querySelector(":scope > .marca-r");
    if (antigo) antigo.remove();
    if (certo == null) return;
    e.classList.add(certo ? "certo" : "errado");
    const m = el("span", "marca-r", certo ? "✓" : "✗");
    m.setAttribute("role", "img");
    m.setAttribute("aria-label", certo ? "certo" : "errado");
    e.append(m);
  }

  // Arrastar: serve para ordenar, classificar e completar.
  // Cada alvo tem as respostas aceitas. "unico" indica que só cabe uma peça.
  function arrastar(caixa, pecas, alvos, mudou) {
    const banco = el("div", "banco");
    banco.setAttribute("role", "group");
    banco.setAttribute("aria-label", "Peças disponíveis");
    const devolver = el("button", "devolver", "Devolver a peça");
    devolver.hidden = true;
    let escolhida = null;
    let ignorarClique = false;

    // No celular, os destinos com nome aparecem em uma barra no pé da tela.
    const destinos = el("div", "destinos");
    destinos.hidden = true;
    destinos.setAttribute("role", "group");
    destinos.setAttribute("aria-label", "Escolha o lugar da peça");
    if (toque && alvos.every(function (t) { return t.nome; })) {
      const topo = el("div", "destinos-topo");
      const nome = el("strong");
      const fechar = el("button", "", "Cancelar");
      fechar.addEventListener("click", function () { escolher(null); });
      topo.append(nome, fechar);
      const opcoes = el("div", "destinos-opcoes");
      alvos.forEach(function (t) {
        const b = el("button", "", t.nome);
        t.atalho = b;
        b.addEventListener("click", function () {
          mover(escolhida, t);
          const proxima = banco.querySelector(".peca");
          if (proxima) proxima.focus({ preventScroll: true });
          else alvos[0].e.scrollIntoView({ block: "center" });
        });
        opcoes.append(b);
      });
      destinos.append(topo, opcoes);
      caixa.append(destinos);
    }

    function escolher(p) {
      if (escolhida) escolhida.setAttribute("aria-pressed", "false");
      escolhida = p;
      if (p) p.setAttribute("aria-pressed", "true");
      caixa.classList.toggle("escolhendo", !!p);
      devolver.hidden = !p || p.parentNode === banco;
      destinos.hidden = !p || !destinos.firstChild;
      if (destinos.hidden) return;
      destinos.querySelector("strong").textContent = p.dataset.valor;
      alvos.forEach(function (t) {
        const n = t.lugar.querySelectorAll(".peca").length;
        t.atalho.textContent = t.nome + (n ? (t.unico ? " ✎" : " (" + n + ")") : "");
        t.atalho.setAttribute("aria-label", "Colocar em " + t.nome + (n && t.unico ? ", já ocupada" : ""));
      });
    }
    function ajustar() {
      alvos.forEach(function (t) {
        t.e.classList.toggle("cheio", !!t.lugar.querySelector(".peca"));
      });
    }
    function por(p, alvo) {
      marcar(p, null);
      if (alvo && alvo.unico) {
        const antes = alvo.lugar.querySelector(".peca");
        if (antes && antes !== p) {
          marcar(antes, null);
          banco.append(antes);
        }
      }
      (alvo ? alvo.lugar : banco).append(p);
      ajustar();
    }
    function mover(p, alvo) {
      por(p, alvo);
      escolher(null);
      mudou();
    }
    function alvoDe(no) {
      return alvos.find(function (t) { return t.e.contains(no); });
    }

    const botoes = pecas.map(function (d) {
      const p = el("button", "peca");
      p.setAttribute("aria-pressed", "false");
      p.dataset.valor = d.texto;
      if (d.cor) {
        const c = el("span", "fio");
        c.style.background = d.cor;
        p.append(c);
      }
      p.append(el("span", "", d.texto));

      let inicio = null;
      let copia = null;
      let sobre = null;
      // Com o dedo, a peça só se solta depois de um instante. Antes disso, o gesto rola a página.
      let espera = 0;
      let solta = false;
      function destino(x, y) {
        const no = document.elementFromPoint(x, y);
        if (!no) return null;
        const t = alvoDe(no);
        return t ? t.e : banco.contains(no) ? banco : null;
      }
      function limpar() {
        if (copia) copia.remove();
        if (sobre) sobre.classList.remove("sobre");
        p.classList.remove("saindo", "solta");
        clearTimeout(espera);
        solta = false;
        inicio = copia = sobre = null;
      }
      p.addEventListener("pointerdown", function (ev) {
        ignorarClique = false;
        if (ev.button || !ev.isPrimary) return;
        const r = p.getBoundingClientRect();
        inicio = { x: ev.clientX, y: ev.clientY, dx: ev.clientX - r.left, dy: ev.clientY - r.top, w: r.width };
        if (ev.pointerType !== "touch") {
          solta = true;
          p.setPointerCapture(ev.pointerId);
          return;
        }
        espera = setTimeout(function () {
          solta = true;
          p.classList.add("solta");
        }, 220);
      });
      p.addEventListener("touchmove", function (ev) {
        if (solta && ev.cancelable) ev.preventDefault();
      }, { passive: false });
      p.addEventListener("contextmenu", function (ev) {
        if (inicio && toque) ev.preventDefault();
      });
      p.addEventListener("pointermove", function (ev) {
        if (!inicio) return;
        if (!copia) {
          if (Math.hypot(ev.clientX - inicio.x, ev.clientY - inicio.y) < 6) return;
          if (!solta) return limpar();
          escolher(null);
          copia = p.cloneNode(true);
          copia.classList.add("copia");
          copia.setAttribute("aria-hidden", "true");
          copia.style.width = inicio.w + "px";
          raiz.append(copia);
          p.classList.add("saindo");
        }
        copia.style.left = ev.clientX - inicio.dx + "px";
        copia.style.top = ev.clientY - inicio.dy + "px";
        // Rola a página quando a peça chega perto da borda.
        if (ev.clientY < 60) scrollBy(0, -12);
        else if (ev.clientY > innerHeight - 60) scrollBy(0, 12);
        const d = destino(ev.clientX, ev.clientY);
        if (d !== sobre) {
          if (sobre) sobre.classList.remove("sobre");
          if (d) d.classList.add("sobre");
          sobre = d;
        }
      });
      p.addEventListener("pointerup", function (ev) {
        const arrastou = !!copia;
        const segurou = solta && ev.pointerType === "touch";
        const d = arrastou && destino(ev.clientX, ev.clientY);
        limpar();
        if (!arrastou) {
          // Nem todo navegador envia o clique depois de um toque longo.
          if (segurou) {
            ignorarClique = true;
            escolher(p);
          }
          return;
        }
        ignorarClique = true;
        if (d) mover(p, d === banco ? null : alvoDe(d));
      });
      p.addEventListener("pointercancel", limpar);
      p.addEventListener("click", function (ev) {
        ev.stopPropagation();
        if (ignorarClique) {
          ignorarClique = false;
          return;
        }
        const t = alvoDe(p);
        if (escolhida && escolhida !== p && t) {
          const q = escolhida;
          mover(q, t);
          q.focus();
        } else escolher(escolhida === p ? null : p);
      });
      return p;
    });

    alvos.forEach(function (t) {
      t.e.addEventListener("click", function () {
        if (!escolhida) return;
        const q = escolhida;
        mover(q, t);
        q.focus();
      });
    });
    function voltar() {
      if (!escolhida) return;
      const q = escolhida;
      mover(q, null);
      q.focus();
    }
    devolver.addEventListener("click", voltar);
    banco.addEventListener("click", voltar);

    function zerar() {
      escolher(null);
      embaralhar(botoes).forEach(function (p) { por(p, null); });
    }
    zerar();

    return {
      banco: banco,
      devolver: devolver,
      zerar: zerar,
      verificar: function () {
        escolher(null);
        let certas = 0;
        let respondidas = 0;
        alvos.forEach(function (t) {
          t.lugar.querySelectorAll(".peca").forEach(function (p) {
            const ok = t.aceita.includes(p.dataset.valor);
            marcar(p, ok);
            respondidas++;
            if (ok) certas++;
          });
        });
        return { certas: certas, respondidas: respondidas, total: alvos.reduce(function (s, t) { return s + t.aceita.length; }, 0) };
      },
      tirarErradas: function () {
        botoes.forEach(function (p) { if (p.classList.contains("errado")) por(p, null); });
      },
      resolver: function () {
        zerar();
        alvos.forEach(function (t) {
          t.aceita.forEach(function (v) {
            const p = botoes.find(function (b) { return b.dataset.valor === v && b.parentNode === banco; });
            if (p) por(p, t);
          });
        });
      }
    };
  }

  const tipos = {
    // itens: textos ou {texto, cor}, já na ordem certa.
    ordenar: function (a, caixa, mudou) {
      const itens = a.itens.map(function (i) { return typeof i === "string" ? { texto: i } : i; });
      const lista = el("ol", "espacos" + (a.colunas ? " em-colunas" : ""));
      const alvos = itens.map(function (i, n) {
        const li = el("li", "espaco");
        const b = el("button", "alvo", String(n + 1));
        b.setAttribute("aria-label", "Colocar na posição " + (n + 1));
        li.append(b);
        lista.append(li);
        return { e: li, lugar: li, unico: true, nome: String(n + 1), aceita: [i.texto] };
      });
      const m = arrastar(caixa, itens, alvos, mudou);
      caixa.append(m.banco, m.devolver, lista);
      return m;
    },
    // grupos: {nome, dica, itens}.
    classificar: function (a, caixa, mudou) {
      const grade = el("div", "grupos");
      const pecas = [];
      const alvos = a.grupos.map(function (g) {
        const d = el("div", "grupo");
        const b = el("button", "alvo");
        b.setAttribute("aria-label", "Colocar em " + g.nome);
        b.append(el("strong", "", g.nome));
        if (g.dica) b.append(el("span", "", g.dica));
        const lugar = el("div", "lugar");
        d.append(b, lugar);
        grade.append(d);
        g.itens.forEach(function (t) { pecas.push({ texto: t }); });
        return { e: d, lugar: lugar, unico: false, nome: g.nome, aceita: g.itens };
      });
      const m = arrastar(caixa, pecas, alvos, mudou);
      caixa.append(m.banco, m.devolver, grade);
      return m;
    },
    // frases: texto com as respostas entre colchetes. extras: peças que sobram.
    completar: function (a, caixa, mudou) {
      const pecas = (a.extras || []).map(function (t) { return { texto: t }; });
      const alvos = [];
      const lista = el("ul", "frases");
      a.frases.forEach(function (f) {
        const li = el("li");
        f.split(/(\[[^\]]+\])/).forEach(function (t) {
          if (t[0] !== "[") {
            li.append(t);
            return;
          }
          const certo = t.slice(1, -1);
          const vao = el("span", "vao");
          const b = el("button", "alvo", "?");
          b.setAttribute("aria-label", "Lacuna " + (alvos.length + 1));
          vao.append(b);
          li.append(vao);
          pecas.push({ texto: certo });
          alvos.push({ e: vao, lugar: vao, unico: true, aceita: [certo] });
        });
        lista.append(li);
      });
      const m = arrastar(caixa, pecas, alvos, mudou);
      caixa.append(m.banco, m.devolver, lista);
      return m;
    },
    // campos: {rotulo, antes, resposta, depois, margem}.
    calcular: function (a, caixa, mudou) {
      if (a.dados) {
        const dl = el("dl", "dados");
        a.dados.forEach(function (d) {
          const g = el("div");
          g.append(el("dt", "", d[0]), el("dd", "", d[1]));
          dl.append(g);
        });
        caixa.append(dl);
      }
      const campos = a.campos.map(function (c) {
        const l = el("label", "campo");
        const linha = el("span", "entrada");
        const i = el("input");
        i.inputMode = "decimal";
        i.autocomplete = "off";
        linha.append(c.antes || "", i, c.depois || "");
        l.append(el("span", "", c.rotulo), linha);
        caixa.append(l);
        i.addEventListener("input", function () {
          marcar(linha, null);
          mudou();
        });
        return { c: c, i: i, linha: linha };
      });
      // Aceita 1.200,50 e 1200.50.
      function ler(s) {
        s = s.replace(/[^\d.,-]/g, "");
        if (s.includes(",")) s = s.replace(/\./g, "").replace(",", ".");
        else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
        return s ? Number(s) : NaN;
      }
      return {
        verificar: function () {
          let certas = 0;
          let respondidas = 0;
          campos.forEach(function (x) {
            if (!x.i.value.trim()) return marcar(x.linha, null);
            const ok = Math.abs(ler(x.i.value) - x.c.resposta) <= (x.c.margem || 0.005) + 1e-9;
            respondidas++;
            if (ok) certas++;
            marcar(x.linha, ok);
          });
          return { certas: certas, respondidas: respondidas, total: campos.length };
        },
        zerar: function () {
          campos.forEach(function (x) { x.i.value = ""; marcar(x.linha, null); });
        },
        tirarErradas: function () {
          campos.forEach(function (x) {
            if (!x.linha.classList.contains("errado")) return;
            x.i.value = "";
            marcar(x.linha, null);
          });
        },
        resolver: function () {
          campos.forEach(function (x) {
            x.i.value = x.c.resposta.toLocaleString("pt-BR");
            marcar(x.linha, null);
          });
        }
      };
    },
    // perguntas: {texto, opcoes, certa, porque}. "certa" é o texto da opção.
    escolher: function (a, caixa, mudou) {
      const blocos = a.perguntas.map(function (p, n) {
        const f = el("fieldset", "pergunta");
        f.append(el("legend", "", p.texto));
        const porque = el("p", "porque", p.porque);
        porque.hidden = true;
        const opcoes = p.opcoes.map(function (o) {
          const l = el("label", "opcao");
          const r = el("input");
          r.type = "radio";
          r.name = a.id + "-" + n;
          r.value = o;
          l.append(r, el("span", "", o));
          r.addEventListener("change", function () {
            limpar();
            mudou();
          });
          f.append(l);
          return { l: l, r: r };
        });
        f.append(porque);
        caixa.append(f);
        function limpar() {
          opcoes.forEach(function (x) { marcar(x.l, null); });
          porque.hidden = true;
        }
        return { p: p, opcoes: opcoes, porque: porque, limpar: limpar };
      });
      return {
        verificar: function () {
          let certas = 0;
          let respondidas = 0;
          blocos.forEach(function (b) {
            b.limpar();
            const x = b.opcoes.find(function (o) { return o.r.checked; });
            if (!x) return;
            const ok = x.r.value === b.p.certa;
            respondidas++;
            if (ok) certas++;
            marcar(x.l, ok);
            b.porque.hidden = !ok;
          });
          return { certas: certas, respondidas: respondidas, total: blocos.length };
        },
        zerar: function () {
          blocos.forEach(function (b) {
            b.limpar();
            b.opcoes.forEach(function (o) { o.r.checked = false; });
          });
        },
        tirarErradas: function () {
          blocos.forEach(function (b) {
            const x = b.opcoes.find(function (o) { return o.l.classList.contains("errado"); });
            if (!x) return;
            x.r.checked = false;
            b.limpar();
          });
        },
        resolver: function () {
          blocos.forEach(function (b) {
            b.limpar();
            b.opcoes.forEach(function (o) { o.r.checked = o.r.value === b.p.certa; });
            b.porque.hidden = false;
          });
        }
      };
    }
  };

  raiz.replaceChildren();
  if (dados.video) raiz.append(video(dados.video));
  raiz.append(placar);
  dados.atividades.forEach(function (a) {
    const s = el("section", "atividade");
    const topo = el("div", "topo-atividade");
    const titulo = el("h3", "", a.titulo);
    titulo.id = "pratica-" + a.id;
    s.setAttribute("aria-labelledby", titulo.id);
    const selo = el("span", "etiqueta feita", "Concluída");
    selo.hidden = !feitas.includes(a.id);
    topo.append(titulo, selo);
    s.append(topo, el("p", "enunciado", a.enunciado));
    if (a.tipo !== "calcular" && a.tipo !== "escolher") {
      s.append(el("p", "como", toque
        ? "Toque em uma peça e depois no lugar dela. Para arrastar, segure a peça por um instante."
        : "Arraste as peças, ou clique em uma peça e depois no lugar dela."));
    }
    const caixa = el("div", "caixa");
    let r = null;
    const acoes = tipos[a.tipo](a, caixa, function () { if (r) r.limpar(); });
    r = rodape(a, selo, acoes);
    s.append(caixa, r.pe, r.retorno);
    raiz.append(s);
  });
  raiz.append(fim);
  atualizarPlacar();
  // As atividades entram depois da página: refaz o salto para #pratique.
  if (location.hash === "#pratique") document.getElementById("pratique").scrollIntoView();
})();

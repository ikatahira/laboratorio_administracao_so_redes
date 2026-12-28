// Peças comuns dos simuladores. Este arquivo é igual nos quatro sites.
// Os simuladores da disciplina ficam em simuladores.js, e cada página escolhe o seu com data-simulador="nome".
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

  // Régua com o valor ao lado do nome.
  function regua(titulo, faixa, valor, escrever, mudou) {
    const l = el("label", "sim-verba");
    const v = el("strong", "", escrever(valor));
    const i = el("input");
    i.type = "range";
    i.min = faixa[0];
    i.max = faixa[1];
    i.step = faixa[2];
    i.value = valor;
    i.addEventListener("input", function () {
      v.textContent = escrever(Number(i.value));
      mudou(Number(i.value));
    });
    l.append(el("span", "", titulo + ": "), v, i);
    return l;
  }

  // Tela de desenho nítida, com as cores da disciplina.
  function tela(raiz, largura, altura, descricao) {
    const e = el("canvas", "sim-tela");
    e.width = largura * 2;
    e.height = altura * 2;
    e.style.aspectRatio = largura + "/" + altura;
    e.setAttribute("role", "img");
    e.setAttribute("aria-label", descricao);
    const c = e.getContext("2d");
    c.scale(2, 2);
    const estilo = getComputedStyle(raiz);
    // No celular o desenho encolhe, e por isso as letras crescem.
    const ampliar = matchMedia("(max-width: 560px)").matches ? 1.6 : 1;
    return {
      e: e,
      c: c,
      cor: function (n) { return estilo.getPropertyValue(n).trim(); },
      fonte: function (n, forte) { return (forte ? "700 " : "") + n * ampliar + "px sans-serif"; }
    };
  }

  // Repete o desenho enquanto a animação estiver ligada e a tela estiver visível.
  // Quem pediu menos movimento ao sistema começa com a animação parada.
  function animacao(e, quadro) {
    let ligada = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    let visivel = false;
    let antes = null;
    const b = el("button", "botao claro");
    function passo(agora) {
      if (!ligada || !visivel) {
        antes = null;
        return;
      }
      quadro(antes == null ? 0 : Math.min(agora - antes, 50) / 1000);
      antes = agora;
      requestAnimationFrame(passo);
    }
    function rotulo() { b.textContent = ligada ? "Pausar" : "Animar"; }
    b.addEventListener("click", function () {
      ligada = !ligada;
      rotulo();
      if (ligada && visivel) requestAnimationFrame(passo);
    });
    new IntersectionObserver(function (l) {
      const agora = l[l.length - 1].isIntersecting;
      if (agora && !visivel && ligada) requestAnimationFrame(passo);
      visivel = agora;
    }).observe(e);
    rotulo();
    return b;
  }

  const reais = function (v) { return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }); };
  const inteiro = function (v) { return Math.round(v).toLocaleString("pt-BR"); };

  function montar(simuladores) {
    document.querySelectorAll("[data-simulador]").forEach(function (raiz) {
      const m = simuladores[raiz.dataset.simulador];
      if (!m) return;
      raiz.replaceChildren();
      m(raiz);
    });
    // O simulador entra depois da página: refaz o salto para a seção do endereço.
    if (location.hash === "#simule" || location.hash === "#pratique") document.querySelector(location.hash).scrollIntoView();
  }

  window.Simulador = { el: el, desafios: desafios, opcoes: opcoes, dados: dados, fixo: fixo, regua: regua, tela: tela, animacao: animacao, reais: reais, inteiro: inteiro, montar: montar };
})();

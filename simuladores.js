// Simuladores das aulas desta disciplina. Os dados são inventados para estudo, e nada é enviado.
(function () {
  const { el, desafios, opcoes, dados, fixo, inteiro, montar } = Simulador;

  montar({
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

    permissoes: function (raiz) {
      const quem = [["dono", "Ana, dona do arquivo"], ["grupo", "Bia, do grupo financeiro"], ["outros", "Caio, de fora do grupo"]];
      const acoes = [["r", "ler", 4], ["w", "alterar", 2], ["x", "executar", 1]];
      const bits = { dono: 6, grupo: 4, outros: 4 };
      const metas = desafios([
        "Folha de pagamento: só Ana lê e altera.",
        "Relatório da equipe: Ana lê e altera, o grupo só lê, e os outros não têm acesso.",
        "Script do servidor: Ana faz tudo, e as outras pessoas leem e executam.",
        "Libere tudo para todos e veja o que Caio passa a poder fazer."
      ], "Muito bem. Cada número soma ler (4), alterar (2) e executar (1). O 777 resolve na pressa, mas deixa qualquer usuário trocar o conteúdo do arquivo.");
      const comando = el("code", "sim-expressao sim-codigo");
      const lista = el("ul", "sim-acessos");
      const painel = el("div", "sim-painel");

      function atualizar() {
        const numero = quem.map(function (q) { return bits[q[0]]; }).join("");
        const letras = quem.map(function (q) {
          return acoes.map(function (a) { return bits[q[0]] & a[2] ? a[0] : "-"; }).join("");
        }).join("");
        comando.textContent = "chmod " + numero + " arquivo\n-" + letras;
        lista.replaceChildren();
        quem.forEach(function (q) {
          const pode = acoes.filter(function (a) { return bits[q[0]] & a[2]; }).map(function (a) { return a[1]; });
          const li = el("li", pode.length ? "sim-certo" : "sim-errado");
          li.append(el("strong", "", q[1]), el("span", "", pode.length ? "Pode " + pode.join(", ").replace(/, ([^,]*)$/, " e $1") + "." : "Não tem acesso."));
          lista.append(li);
        });
        const n = ["600", "640", "755", "777"].indexOf(numero);
        if (n >= 0) metas.cumprir(n);
      }
      [["dono", "Dono (u)"], ["grupo", "Grupo (g)"], ["outros", "Outros (o)"]].forEach(function (g) {
        painel.append(opcoes(g[1], acoes.map(function (a) { return { valor: a[2], texto: a[0] + ", " + a[1] }; }), acoes.map(function (a) { return a[2]; }).filter(function (v) { return bits[g[0]] & v; }), function (v, sim) {
          bits[g[0]] = sim ? bits[g[0]] | v : bits[g[0]] & ~v;
          atualizar();
        }, true));
      });
      raiz.append(
        el("p", "", "Um arquivo pertence a Ana e ao grupo financeiro. Marque as permissões e veja o comando e o que cada pessoa consegue fazer."),
        metas.caixa, fixo(comando), painel, lista,
        el("p", "sim-nota", "O Linux usa só a primeira categoria em que a pessoa se encaixa: dono, depois grupo, depois outros. O usuário root passa por cima dessas regras. Em um diretório, o x significa poder entrar nele.")
      );
      atualizar();
    },

    backup: function (raiz) {
      const TOTAL = 100; // GB de dados
      const POR_DIA = 10; // GB que mudam por dia
      const locais = [
        { valor: "servidor", texto: "No próprio servidor" },
        { valor: "rede", texto: "Em outro equipamento da sala" },
        { valor: "fora", texto: "Fora da empresa" },
        { valor: "imutavel", texto: "Fora da empresa, imutável" }
      ];
      // Cópias que cada desastre destrói.
      const desastres = [
        ["Alguém apagou uma pasta por engano", []],
        ["O disco do servidor queimou", ["servidor"]],
        ["Um incêndio atingiu a sala", ["servidor", "rede"]],
        ["Um ransomware alcançou tudo o que podia ser alterado", ["servidor", "rede", "fora"]]
      ];
      const marcados = new Set(["servidor"]);
      let tipo = "completo";
      let intervalo = 24;
      const metas = desafios([
        "Recupere os dados nos quatro desastres, com cópias em pelo menos dois lugares.",
        "Mantenha isso, perca no máximo 4 horas de trabalho e use até 1.000 GB.",
        "Mantenha a proteção e até 1.000 GB, mas restaure com no máximo 2 conjuntos."
      ], "Muito bem. O incremental economiza espaço, mas pede todos os conjuntos na restauração. O diferencial fica no meio do caminho. E sem uma cópia imutável, o ransomware pode levar tudo.");
      const nums = dados(["Trabalho perdido", "Conjuntos para restaurar", "Espaço por semana"]);
      const lista = el("ul", "sim-acessos");

      function atualizar() {
        const n = 7 * 24 / intervalo;
        const mudanca = POR_DIA * intervalo / 24;
        const espaco = marcados.size * (tipo === "completo" ? n * TOTAL : TOTAL + mudanca * (tipo === "incremental" ? n - 1 : n * (n - 1) / 2));
        const conjuntos = tipo === "completo" ? 1 : tipo === "incremental" ? n : 2;
        nums.mostrar(marcados.size ? ["Até " + intervalo + " h", tipo === "incremental" ? "Até " + n : conjuntos, inteiro(espaco) + " GB"] : ["Tudo", "Nenhum", "0 GB"]);
        let salvos = 0;
        lista.replaceChildren();
        desastres.forEach(function (d) {
          const sobra = locais.filter(function (l) { return marcados.has(l.valor) && !d[1].includes(l.valor); });
          if (sobra.length) salvos++;
          const li = el("li", sobra.length ? "sim-certo" : "sim-errado");
          li.append(
            el("strong", "", (sobra.length ? "✓ " : "✗ ") + d[0]),
            el("span", "", sobra.length ? "Dados recuperados com a cópia: " + sobra[0].texto.toLowerCase() + "." : "Nenhuma cópia sobrou.")
          );
          lista.append(li);
        });
        if (salvos === desastres.length && marcados.size >= 2) {
          metas.cumprir(0);
          if (intervalo <= 4 && espaco <= 1000) metas.cumprir(1);
          if (conjuntos <= 2 && espaco <= 1000) metas.cumprir(2);
        }
      }
      const painel = el("div", "sim-painel");
      painel.append(
        opcoes("Onde ficam as cópias", locais, ["servidor"], function (v, sim) {
          if (sim) marcados.add(v);
          else marcados.delete(v);
          atualizar();
        }, true),
        opcoes("Tipo de backup", [{ valor: "completo", texto: "Completo" }, { valor: "incremental", texto: "Incremental" }, { valor: "diferencial", texto: "Diferencial" }], tipo, function (v) { tipo = v; atualizar(); }),
        opcoes("Um backup a cada", [24, 12, 4].map(function (v) { return { valor: v, texto: v + " horas" }; }), intervalo, function (v) { intervalo = v; atualizar(); })
      );
      raiz.append(
        el("p", "", "A empresa tem 100 GB de dados, e 10 GB mudam por dia. Monte o plano de backup e veja se ele resiste aos desastres."),
        metas.caixa, fixo(nums.dl), painel, lista,
        el("p", "sim-nota", "Conta simplificada: um backup completo no início da semana, sem compactação. O pior caso é um desastre logo antes do próximo backup.")
      );
      atualizar();
    }
  });
})();

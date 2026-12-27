// Datas, turmas e link dos slides de 2027/1.
// Para mudar uma data, altere só este arquivo: todas as páginas usam estes valores.
// (R) indica reposição aos sábados, ainda sujeita a confirmação.
const CRONOGRAMA = {
  ano: 2027,
  slides: "https://canva.link/b8eiuq5rfb46m77", // link público de visualização dos slides
  turmas: ["Manhã", "Noite"],
  aulas: {
    1: ["17/02", "19/02"],
    2: ["24/02", "26/02"],
    3: ["03/03", "05/03"],
    4: ["10/03", "12/03"],
    5: ["17/03", "19/03"],
    6: ["20/03 (R)", "20/03 (R)"],
    7: ["24/03", "20/03 (R)"],
    8: ["31/03", "02/04"],
    9: ["07/04", "09/04"],
    10: ["14/04", "16/04"],
    11: ["28/04", "17/04 (R)"],
    12: ["05/05", "17/04 (R)"],
    13: ["08/05 (R)", "23/04"],
    14: ["12/05", "30/04"],
    15: ["19/05", "07/05"],
    16: ["26/05", "14/05"],
    17: ["02/06", "21/05"],
    18: ["09/06", "04/06"],
    19: ["16/06", "11/06"],
    20: ["23/06", "18/06"]
  }
};

(function () {
  const { ano, slides, turmas, aulas } = CRONOGRAMA;

  document.querySelectorAll("[data-aula]").forEach(function (el) {
    const datas = aulas[el.dataset.aula];
    if (datas) el.textContent = datas[Number(el.dataset.turma) || 0];
  });

  document.querySelectorAll("[data-slides]").forEach(function (el) {
    if (!slides) return;
    el.href = slides;
    el.hidden = false;
  });

  const aviso = document.getElementById("proxima-aula");
  if (!aviso) return;
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  const textos = [];
  turmas.forEach(function (turma, i) {
    const proxima = Object.keys(aulas).map(Number).sort(function (a, b) { return a - b; }).find(function (n) {
      const partes = aulas[n][i].slice(0, 5).split("/").map(Number);
      return new Date(ano, partes[1] - 1, partes[0]) >= hoje;
    });
    if (!proxima) return;
    textos.push((turmas.length > 1 ? turma + ": a" : "A") + "ula " + proxima + ", em " + aulas[proxima][i]);
    const linha = document.getElementById("aula-" + proxima);
    if (linha) linha.classList.add("proxima");
  });
  if (textos.length) {
    aviso.textContent = "Próxima aula. " + textos.join(". ") + ".";
    aviso.hidden = false;
  }
})();
